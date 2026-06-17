import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  FormField,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@erp/design-system/primitives";
import { redirect } from "next/navigation";

import { requireAuthenticatedUser } from "@/features/auth/session";
import { createBusinessAction } from "@/features/business/actions";
import { resolveActiveBusinessForAuthUser } from "@/features/business/service";

const industries = [
  { label: "Retail", value: "retail" },
  { label: "Manufacturing", value: "manufacturing" },
  { label: "Services", value: "services" },
  { label: "Education", value: "education" },
  { label: "Other", value: "other" }
];

type BusinessSetupPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function BusinessSetupPage({ searchParams }: BusinessSetupPageProps) {
  const params = await searchParams;
  const user = await requireAuthenticatedUser();
  const activeBusiness = await resolveActiveBusinessForAuthUser(user.authUserId);

  if (activeBusiness) {
    redirect(`/business/${activeBusiness.business.slug}`);
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center justify-center">
        <Card className="w-full max-w-xl">
          <CardHeader>
            <CardTitle>Setup business</CardTitle>
            <CardDescription>
              Buat business pertama. Sistem akan otomatis membuat membership owner untuk akun ini.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={createBusinessAction} className="space-y-4">
              <Alert>
                <AlertDescription>
                  Belum ada business aktif untuk akun ini. Lengkapi data singkat di bawah agar workspace owner bisa dibuat.
                </AlertDescription>
              </Alert>

              <FormField
                error={params?.error}
                hint="Nama ini akan dipakai sebagai identitas workspace dan dasar slug business."
                label="Business name"
                required
                htmlFor="businessName"
              >
                <Input id="businessName" name="businessName" placeholder="PT Contoh ERP" />
              </FormField>

              <FormField label="Industry" htmlFor="industry">
                <Select name="industry" defaultValue="retail">
                  <SelectTrigger id="industry">
                    <SelectValue placeholder="Pilih industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((industry) => (
                      <SelectItem key={industry.value} value={industry.value}>
                        {industry.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormField>

              <Button className="w-full" type="submit">
                Create business
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
