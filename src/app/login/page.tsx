import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Log in · VSS ERP" };

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-sm flex-col justify-center gap-8 px-6 py-12">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted">Vashundra Solar Solutions</p>
        <h1 className="text-3xl font-bold text-brand-dark">VSS ERP</h1>
      </div>
      <LoginForm />
      <p className="text-sm text-muted">New staff get their login from a director.</p>
    </main>
  );
}
