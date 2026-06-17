import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@erp/design-system/primitives";

import { logoutAction } from "@/features/auth/actions";
import { requireAuthenticatedUser } from "@/features/auth/session";
import { resolveActiveBusinessForAuthUser } from "@/features/business/service";

type BusinessHomePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BusinessHomePage({ params }: BusinessHomePageProps) {
  const [{ slug }, user] = await Promise.all([params, requireAuthenticatedUser()]);
  const activeBusiness = await resolveActiveBusinessForAuthUser(user.authUserId);

  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground">
      <section className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-muted-foreground">Business workspace</p>
            <h1 className="mt-2 text-3xl font-bold tracking-normal">
              {activeBusiness?.business.name ?? slug}
            </h1>
          </div>
          <form action={logoutAction}>
            <Button type="submit" variant="outline">
              Logout
            </Button>
          </form>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Active business ready</CardTitle>
            <CardDescription>
              Auth, owner membership, dan active business resolver sudah terhubung sebagai fondasi Sprint 3.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4 text-sm md:grid-cols-3">
              <div className="rounded-md border border-border bg-background p-4">
                <dt className="font-semibold text-muted-foreground">Business slug</dt>
                <dd className="mt-1 font-bold">{activeBusiness?.business.slug ?? slug}</dd>
              </div>
              <div className="rounded-md border border-border bg-background p-4">
                <dt className="font-semibold text-muted-foreground">Membership</dt>
                <dd className="mt-1 font-bold">{activeBusiness?.membership.status ?? "unknown"}</dd>
              </div>
              <div className="rounded-md border border-border bg-background p-4">
                <dt className="font-semibold text-muted-foreground">Owner email</dt>
                <dd className="mt-1 font-bold">{user.email}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
