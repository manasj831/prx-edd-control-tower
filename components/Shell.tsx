import Link from "next/link";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen px-5 py-5 md:px-8 md:py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-black/5 bg-white/70 p-4 shadow-soft backdrop-blur md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-lg font-black text-white">
              PRx
            </div>
            <div>
              <p className="text-sm font-semibold text-muted">Delivery date systems</p>
              <h1 className="text-xl font-black tracking-tight text-ink">EDD Control Tower</h1>
            </div>
          </Link>
          <nav className="flex flex-wrap gap-2 text-sm font-semibold text-muted">
            <a className="rounded-full bg-black/[0.04] px-4 py-2 hover:bg-black/[0.07]" href="/#overview">Overview</a>
            <a className="rounded-full bg-black/[0.04] px-4 py-2 hover:bg-black/[0.07]" href="/#warehouse">Warehouse</a>
            <a className="rounded-full bg-black/[0.04] px-4 py-2 hover:bg-black/[0.07]" href="/#issues">Issues</a>
          </nav>
        </header>
        {children}
      </div>
    </main>
  );
}
