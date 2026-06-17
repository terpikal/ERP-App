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

import { loginAction } from "@/features/auth/actions";

type LoginPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>
          Masuk ke Core App untuk melanjutkan setup business dan membership.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={loginAction} className="space-y-4">
          {params?.error ? (
            <Alert variant="destructive">
              <AlertDescription>{params.error}</AlertDescription>
            </Alert>
          ) : null}

          <FormField label="Email" required htmlFor="email">
            <Input id="email" name="email" placeholder="owner@company.com" type="email" />
          </FormField>

          <FormField label="Password" required htmlFor="password">
            <Input id="password" name="password" placeholder="Minimal 8 karakter" type="password" />
          </FormField>

          <Button className="w-full" type="submit">
            Login
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Belum punya akun?{" "}
            <Link className="font-semibold text-primary" href="/register">
              Register
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
