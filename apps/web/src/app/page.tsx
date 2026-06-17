const sprintItems = [
  "Sprint 0 foundation selesai",
  "Sprint 1 design system port selesai",
  "Sprint 2 data architecture selesai",
  "Sprint 3 auth dan business setup siap dimulai"
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-md border border-border bg-card px-3 py-1 text-sm font-semibold text-muted-foreground">
              Local development shell
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold tracking-normal text-foreground sm:text-5xl">
                ERP Core App
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                Fondasi Next.js sudah aktif untuk menjalankan aplikasi lokal
                sebelum masuk Sprint 3. Halaman ini memakai token warna dan
                tipografi dari design system yang sudah dipindahkan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm"
                href="/"
              >
                Core app ready
              </a>
              <a
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-card px-5 text-sm font-semibold text-foreground"
                href="/design-system"
              >
                Design system route
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-card-foreground">
                Development status
              </h2>
              <p className="text-sm leading-6 text-muted-foreground">
                Ringkasan kesiapan sebelum auth, business, dan membership.
              </p>
            </div>
            <div className="mt-6 space-y-3">
              {sprintItems.map((item) => (
                <div
                  className="flex items-center gap-3 rounded-md border border-border bg-background px-4 py-3 text-sm font-semibold"
                  key={item}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
