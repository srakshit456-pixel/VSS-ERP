import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isRole, type Role } from "@/lib/roles";

export type StaffMember = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  role: Role;
  active: boolean;
};

export type CurrentStaff =
  | { status: "ok"; staff: StaffMember }
  | { status: "inactive"; email: string }
  | { status: "not_staff"; email: string };

/**
 * Who is logged in, checked against the staff table.
 * Sends anyone not logged in to /login.
 */
export async function getCurrentStaff(): Promise<CurrentStaff> {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  if (!claims?.sub) redirect("/login");

  const email = typeof claims.email === "string" ? claims.email : "";
  const { data } = await supabase
    .from("staff")
    .select("id, full_name, email, phone, role, active")
    .eq("id", claims.sub)
    .maybeSingle();

  if (!data || !isRole(data.role)) return { status: "not_staff", email };
  if (!data.active) return { status: "inactive", email };
  return { status: "ok", staff: data as StaffMember };
}

/** For pages and actions that need an active staff member, optionally with given roles. */
export async function requireStaff(roles?: Role[]): Promise<StaffMember> {
  const current = await getCurrentStaff();
  if (current.status !== "ok") redirect("/");
  if (roles && !roles.includes(current.staff.role)) redirect("/");
  return current.staff;
}
