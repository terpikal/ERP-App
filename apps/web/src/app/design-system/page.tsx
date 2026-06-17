export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground">
      <section className="mx-auto max-w-5xl space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-muted-foreground">
            Design system route
          </p>
          <h1 className="text-3xl font-bold tracking-normal">
            ERP Design System
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Route ini disiapkan sebagai titik masuk review lokal. Konten detail
            design system akan mengikuti dokumen dan package `@erp/design-system`.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {["Tokens", "Components", "Patterns"].map((item) => (
            <article
              className="rounded-lg border border-border bg-card p-5 shadow-sm"
              key={item}
            >
              <h2 className="text-base font-bold text-card-foreground">
                {item}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Ready for local review.
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
