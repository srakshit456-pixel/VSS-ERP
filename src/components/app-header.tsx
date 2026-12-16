import Link from "next/link";

export function AppHeader({ title, badge, back }: { title: string; badge?: string; back?: string }) {
  return (
    <header className="bg-brand-dark px-4 pb-4 pt-5 text-white">
      <div className="mx-auto flex w-full max-w-2xl items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          {back ? (
            <Link href={back} className="text-sm font-semibold text-brand-light">
              ‹ Back
            </Link>
          ) : (
            <span className="text-xs text-brand-light">Vashundra Solar Solutions</span>
          )}
          <h1 className="text-xl font-bold">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          {badge ? (
            <span className="rounded-full bg-brand-mid px-3 py-1 text-xs">{badge}</span>
          ) : null}
          <form action="/auth/signout" method="post">
            <button type="submit" className="min-h-11 rounded-full px-3 text-xs font-semibold text-brand-light">
              Log out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
