import { Alert, AlertDescription, AlertTitle, Button, Card, CardContent } from "@erp/design-system/primitives";

export interface PermissionDeniedStateProps {
  title?: string;
  description?: string;
  permissionKey?: string;
  moduleName?: string;
  actionHref?: string;
  actionLabel?: string;
}

export function PermissionDeniedState({
  title = "Akses belum tersedia",
  description = "Role Anda belum memiliki permission yang dibutuhkan untuk membuka area ini.",
  permissionKey,
  moduleName,
  actionHref,
  actionLabel = "Kembali ke daftar modul"
}: PermissionDeniedStateProps) {
  return (
    <Card className="border-dashed shadow-none">
      <CardContent className="space-y-5 p-6">
        <Alert>
          <AlertTitle>{title}</AlertTitle>
          <AlertDescription>{description}</AlertDescription>
        </Alert>

        <div className="grid gap-3 text-sm sm:grid-cols-2">
          {moduleName ? (
            <div className="rounded-md border border-border bg-muted/30 px-3 py-2">
              <div className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Module</div>
              <div className="mt-1 font-semibold text-foreground">{moduleName}</div>
            </div>
          ) : null}
          {permissionKey ? (
            <div className="rounded-md border border-border bg-muted/30 px-3 py-2">
              <div className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Permission</div>
              <div className="mt-1 font-mono text-xs font-semibold text-foreground">{permissionKey}</div>
            </div>
          ) : null}
        </div>

        {actionHref ? (
          <Button asChild variant="outline">
            <a href={actionHref}>{actionLabel}</a>
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
