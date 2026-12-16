export function PageLoading() {
  return (
    <>
      <div className="h-[84px] bg-brand-dark" />
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-3 p-4" aria-busy="true">
        <p className="sr-only">Loading…</p>
        <div className="card h-20 animate-pulse" />
        <div className="card h-20 animate-pulse" />
        <div className="card h-20 animate-pulse" />
      </main>
    </>
  );
}
