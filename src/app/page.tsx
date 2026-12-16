import { Suspense } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/app-header";
import { PageLoading } from "@/components/page-loading";
import { getCurrentStaff } from "@/lib/auth";
import { MENUS, ROLE_LABELS } from "@/lib/roles";

export default function HomePage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const current = await getCurrentStaff();

  if (current.status !== "ok") {
    const message =
      current.status === "inactive"
        ? "Your account has been switched off. Please speak to a director."
        : "Your login works, but you haven't been added to the staff list yet. Please ask a director to add you.";
    return (
      <>
        <AppHeader title="VSS ERP" />
        <main className="mx-auto flex w-full max-w-2xl flex-col gap-3 p-4">
          <p className="rounded-xl bg-warn-bg p-4 text-sm text-warn-fg">{message}</p>
          <p className="text-sm text-muted">Logged in as {current.email}</p>
        </main>
      </>
    );
  }

  const { staff } = current;
  const menu = MENUS[staff.role];

  return (
    <>
      <AppHeader title={`Hello, ${staff.full_name.split(" ")[0]}`} badge={ROLE_LABELS[staff.role]} />
      <main className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 p-4 sm:grid-cols-2">
        {menu.map((item) =>
          item.href ? (
            <Link key={item.title} href={item.href} className="card flex flex-col gap-1 hover:ring-2 hover:ring-brand">
              <span className="font-semibold">{item.title}</span>
              <span className="text-sm text-muted">{item.description}</span>
            </Link>
          ) : (
            <div key={item.title} className="card flex flex-col gap-1 opacity-75">
              <span className="font-semibold">{item.title}</span>
              <span className="text-sm text-muted">{item.description}</span>
              <span className="mt-1 self-start rounded-md bg-surface-2 px-2 py-0.5 text-xs font-semibold text-muted">
                Coming in a later module
              </span>
            </div>
          ),
        )}
      </main>
    </>
  );
}
