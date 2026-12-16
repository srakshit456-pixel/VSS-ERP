import type { Metadata } from "next";
import { Suspense } from "react";
import { AppHeader } from "@/components/app-header";
import { PageLoading } from "@/components/page-loading";
import { requireStaff } from "@/lib/auth";
import { ROLES, ROLE_LABELS } from "@/lib/roles";
import { createClient } from "@/lib/supabase/server";
import { AddStaffForm, StaffCard, type StaffRow } from "./forms";

export const metadata: Metadata = { title: "Staff · VSS ERP" };

export default function StaffPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <StaffContent />
    </Suspense>
  );
}

async function StaffContent() {
  const me = await requireStaff(["director"]);
  const supabase = await createClient();
  const { data } = await supabase
    .from("staff")
    .select("id, full_name, email, phone, role, active")
    .order("active", { ascending: false })
    .order("full_name");
  const people = (data ?? []) as StaffRow[];
  const activeCount = people.filter((p) => p.active).length;

  return (
    <>
      <AppHeader title="Staff" badge={ROLE_LABELS[me.role]} back="/" />
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4">
        <p className="text-sm text-muted">
          {activeCount} active {activeCount === 1 ? "person" : "people"}.{" "}
          {ROLES.map((r) => {
            const n = people.filter((p) => p.active && p.role === r).length;
            return n ? `${ROLE_LABELS[r]}: ${n}` : null;
          })
            .filter(Boolean)
            .join(" · ")}
        </p>
        {people.map((p) => (
          <StaffCard key={p.id} person={p} isMe={p.id === me.id} />
        ))}
        <AddStaffForm />
      </main>
    </>
  );
}
