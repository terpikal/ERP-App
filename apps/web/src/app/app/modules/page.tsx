import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@erp/design-system/primitives";

import { PermissionDeniedState } from "@/features/access/PermissionDeniedState";
import { getRegisteredModules, validateRegisteredModules } from "@/features/modules/registry";

export default function ModulesPage() {
  const modules = getRegisteredModules();
  const validation = validateRegisteredModules();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <Badge variant={validation.valid ? "secondary" : "destructive"}>
              {validation.valid ? "Registry valid" : "Registry perlu dicek"}
            </Badge>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-normal text-foreground">Module registry</h1>
              <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                Daftar modul aktif dari kontrak registry. Surface ini dipakai untuk review modul, permission, navigation,
                dan empty/denied state sebelum guard route penuh dipasang.
              </p>
            </div>
          </div>
          <Button asChild variant="outline">
            <a href="/">Dashboard</a>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            {modules.map((moduleConfig) => (
              <Card key={moduleConfig.key}>
                <CardHeader>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-xl">{moduleConfig.name}</CardTitle>
                      <CardDescription className="leading-6">{moduleConfig.description}</CardDescription>
                    </div>
                    <Badge variant="secondary">Registered</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <ModuleMetric label="Route prefix" value={moduleConfig.routePrefix} />
                    <ModuleMetric label="Permissions" value={String(moduleConfig.permissions.length)} />
                    <ModuleMetric label="Navigation" value={String(moduleConfig.navigation.length)} />
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-sm font-semibold text-foreground">Permission keys</h2>
                    <div className="flex flex-wrap gap-2">
                      {moduleConfig.permissions.map((permission) => (
                        <Badge className="font-mono text-xs" key={permission} variant="outline">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <aside className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Access state</CardTitle>
                <CardDescription className="leading-6">
                  Komponen reusable untuk route guard ketika role user belum memenuhi permission modul.
                </CardDescription>
              </CardHeader>
            </Card>

            <PermissionDeniedState
              actionHref="/app/modules"
              moduleName="HRIS"
              permissionKey="hris.employee.read"
              title="Permission dibutuhkan"
            />
          </aside>
        </div>
      </section>
    </main>
  );
}

interface ModuleMetricProps {
  label: string;
  value: string;
}

function ModuleMetric({ label, value }: ModuleMetricProps) {
  return (
    <div className="rounded-md border border-border bg-muted/30 px-3 py-2">
      <div className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">{label}</div>
      <div className="mt-1 truncate text-sm font-semibold text-foreground">{value}</div>
    </div>
  );
}
