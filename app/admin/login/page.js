import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = {
  title: "Admin sign in | Aria",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <div className="rounded-2xl border border-navy/10 bg-white px-8 py-10 shadow-[0_24px_60px_-36px_rgba(12,35,64,0.35)]">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-rust">Admin</p>
        <h1 className="mt-2 font-display text-4xl text-navy">Sign in</h1>
        <p className="mt-3 mb-8 text-sm text-navy/60">
          Use your administrator account to manage the website.
        </p>
        <Suspense fallback={<p className="text-sm text-navy/50">Loading…</p>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
