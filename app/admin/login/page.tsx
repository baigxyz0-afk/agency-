import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080B12] px-6">
      <div className="w-full max-w-sm rounded-md border border-[#202938] bg-[#111827] p-8 shadow-2xl">
        <p className="font-display text-lg text-[#F5F7FA]">{siteConfig.shortName} Admin</p>
        <h1 className="mt-1 text-2xl text-[#F5F7FA]">Sign in</h1>
        <div className="mt-8">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
