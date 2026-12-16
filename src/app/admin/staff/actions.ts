"use server";

import { revalidatePath } from "next/cache";
import { requireStaff } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { isRole } from "@/lib/roles";

export type FormState = { ok?: string; error?: string };

const MIN_PASSWORD = 8;

export async function addStaff(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireStaff(["director"]);

  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const role = formData.get("role");
  const password = String(formData.get("password") ?? "");

  if (!fullName) return { error: "Enter the person's name." };
  if (!email.includes("@")) return { error: "Enter a valid email address." };
  if (!isRole(role)) return { error: "Choose a role." };
  if (password.length < MIN_PASSWORD) {
    return { error: `The first password must be at least ${MIN_PASSWORD} characters.` };
  }

  const admin = createAdminClient();
  const { data: created, error: authError } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });
  if (authError || !created.user) {
    const taken = authError?.message?.toLowerCase().includes("already");
    return { error: taken ? "Someone already uses this email." : "Couldn't create the login. Please try again." };
  }

  // Insert as the logged-in director so the staff table's security rules apply.
  const supabase = await createClient();
  const { error: insertError } = await supabase.from("staff").insert({
    id: created.user.id,
    full_name: fullName,
    email,
    phone,
    role,
  });
  if (insertError) {
    // Don't leave a login behind with no staff record.
    await admin.auth.admin.deleteUser(created.user.id);
    return { error: "Couldn't save this person to the staff list. Please try again." };
  }

  revalidatePath("/admin/staff");
  return { ok: `${fullName} added. Share their email and first password with them.` };
}

export async function updateStaff(_prev: FormState, formData: FormData): Promise<FormState> {
  const me = await requireStaff(["director"]);

  const id = String(formData.get("id") ?? "");
  const role = formData.get("role");
  const active = formData.get("active") === "on";
  if (!id || !isRole(role)) return { error: "Something was missing. Please try again." };
  if (id === me.id && (role !== "director" || !active)) {
    return { error: "You can't remove your own director access. Ask the other director." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("staff").update({ role, active }).eq("id", id);
  if (error) return { error: "Couldn't save the change. Please try again." };

  revalidatePath("/admin/staff");
  return { ok: "Saved." };
}

export async function resetPassword(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireStaff(["director"]);

  const id = String(formData.get("id") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!id) return { error: "Something was missing. Please try again." };
  if (password.length < MIN_PASSWORD) {
    return { error: `The new password must be at least ${MIN_PASSWORD} characters.` };
  }

  // Only reset passwords for people on the staff list.
  const supabase = await createClient();
  const { data: person } = await supabase.from("staff").select("id").eq("id", id).maybeSingle();
  if (!person) return { error: "This person isn't on the staff list." };

  const admin = createAdminClient();
  const { error } = await admin.auth.admin.updateUserById(id, { password });
  if (error) return { error: "Couldn't change the password. Please try again." };

  return { ok: "Password changed. Share it with them in person." };
}
