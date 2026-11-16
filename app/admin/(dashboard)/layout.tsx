import Link from "next/link";
import { logout } from "@/app/admin/actions/auth";
import { siteConfig } from "@/lib/site-config";
import { QuickAddAgencyForm } from "@/components/admin/quick-add-agency-form";

const adminNav = [
  { label: "Dashboard", href: "/admin" },
  { label: "Agencies", href: "/admin/agencies" },
  { label: "Import CSV", href: "/admin/agencies/import" },
  { label: "Industries & Locations", href: "/admin/taxonomy" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#080B12]">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-[#202938] bg-[#111827] sm:flex">
        <div className="border-b border-[#202938] px-6 py-5">
          <Link href="/admin" className="font-display text-lg text-[#F5F7FA]">{siteConfig.shortName}</Link>
          <p className="text-xs text-[#6B7280]">Admin</p>
        </div>

        <div className="flex-1 overflow-y-auto">
          <nav className="flex flex-col gap-1 p-4" aria-label="Admin">
            {adminNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-sm px-3 py-2 text-sm text-[#A8B1C2] hover:bg-[#080B12] hover:text-[#60A5FA] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-[#202938] p-4">
            <QuickAddAgencyForm />
          </div>
        </div>

        <form action={logout} className="border-t border-[#202938] p-4">
          <button type="submit" className="w-full rounded-sm px-3 py-2 text-left text-sm text-[#6B7280] hover:bg-[#080B12] hover:text-[#F5F7FA] transition-colors">
            Sign out
          </button>
        </form>
      </aside>

      <div className="flex-1 bg-[#080B12]">
        <header className="flex items-center justify-between border-b border-[#202938] bg-[#0D111A] px-6 py-4 sm:hidden">
          <Link href="/admin" className="font-display text-lg text-[#F5F7FA]">{siteConfig.shortName} Admin</Link>
          <form action={logout}>
            <button type="submit" className="text-sm text-[#6B7280]">Sign out</button>
          </form>
        </header>
        <main className="p-6 sm:p-10 bg-[#080B12]">{children}</main>
      </div>
    </div>
  );
}
