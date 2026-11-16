"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { primaryNav, siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#202938] bg-[#0D111A]/95 backdrop-blur-md">
      <div className="container-agency flex h-[4.5rem] items-center justify-between py-4">
        <Link
          href="/"
          className="font-display text-xl tracking-tight text-[#F5F7FA] hover:text-[#60A5FA] transition-colors"
          onClick={() => setOpen(false)}
        >
          {siteConfig.shortName}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => {
            const hasActiveChild = item.children?.some((child) => isActive(child.href));
            const itemActive = isActive(item.href) || hasActiveChild;

            return item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  className={`flex items-center gap-1 text-sm transition-colors ${
                    itemActive ? "text-[#3B82F6] font-medium" : "text-[#A8B1C2] hover:text-[#60A5FA]"
                  }`}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-xs">▾</span>
                </button>
                {servicesOpen && (
                  <div className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-1 rounded border border-[#202938] bg-[#111827] p-5 shadow-2xl shadow-black/70">
                      {item.children.map((child) => {
                        const childActive = isActive(child.href);
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`rounded-sm px-2.5 py-1.5 text-sm transition-colors ${
                              childActive
                                ? "text-[#3B82F6] bg-[#0D111A] font-medium"
                                : "text-[#A8B1C2] hover:bg-[#0D111A] hover:text-[#60A5FA]"
                            }`}
                            onClick={() => setServicesOpen(false)}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  itemActive ? "text-[#3B82F6] font-medium" : "text-[#A8B1C2] hover:text-[#60A5FA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button href="/contact" className="!px-5 !py-2.5">
            Start a Project
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            className="text-[#F5F7FA] p-1"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block w-6 border-t-2 border-[#F5F7FA]" />
            <span className="mt-1.5 block w-6 border-t-2 border-[#F5F7FA]" />
            <span className="mt-1.5 block w-4 border-t-2 border-[#F5F7FA]" />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#202938] bg-[#0D111A] lg:hidden">
          <nav className="container-agency flex flex-col gap-1 py-4" aria-label="Mobile">
            {primaryNav.map((item) => {
              const active = isActive(item.href);
              return (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className={`block py-2 text-base transition-colors ${
                      active ? "text-[#3B82F6] font-medium" : "text-[#F5F7FA] hover:text-[#60A5FA]"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-3 flex flex-col border-l border-[#202938] pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`py-1.5 text-sm transition-colors ${
                            isActive(child.href)
                              ? "text-[#3B82F6] font-medium"
                              : "text-[#A8B1C2] hover:text-[#60A5FA]"
                          }`}
                          onClick={() => setOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Button href="/contact" className="mt-4 justify-center">
              Start a Project
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
