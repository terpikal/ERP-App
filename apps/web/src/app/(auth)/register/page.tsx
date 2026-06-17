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
  Input
} from "@erp/design-system/primitives";
import Link from "next/link";

import { registerAction } from "@/features/auth/actions";

type RegisterPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const params = await searchParams;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Register owner</CardTitle>
        <CardDescription>
          Buat akun owner pertama sebelum membuat business di Core App.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={registerAction} className="space-y-4">
          {params?.error ? (
            <Alert variant="destructive">
              <AlertDescription>{params.error}</AlertDescription>
            </Alert>
          ) : null}

          <FormField label="Nama" htmlFor="displayName">
            <Input id="displayName" name="displayName" placeholder="Nama owner" />
          </FormField>

          <FormField label="Email" required htmlFor="email">
            <Input id="email" name="email" placeholder="owner@company.com" type="email" />
          </FormField>

          <FormField label="Password" required hint="Gunakan minimal 8 karakter." htmlFor="password">
            <Input id="password" name="password" placeholder="Minimal 8 karakter" type="password" />
          </FormField>

          <Button className="w-full" type="submit">
            Register
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Sudah punya akun?{" "}
            <Link className="font-semibold text-primary" href="/login">
              Login
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
