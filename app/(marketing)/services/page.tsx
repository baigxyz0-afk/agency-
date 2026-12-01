import Link from "next/link";
import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Web Development & SEO Services",
  description:
    "Full-stack web development, custom web applications, e-commerce, SaaS, and technical SEO services — scoped, built, and ranked by one team.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Web Development & SEO Services | Fieldstone Digital",
    description:
      "Full-stack web development, custom web applications, e-commerce, SaaS, and technical SEO services — scoped, built, and ranked by one team.",
    url: "/services",
  },
};

const devServices = services.filter((s) => s.category === "development");
const seoServices = services.filter((s) => s.category === "seo");

export default function ServicesPage() {
  return (
    <>
      <Section className="!pb-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]} />
        <Eyebrow>Services</Eyebrow>
        <h1 className="max-w-2xl text-4xl sm:text-5xl text-[#F5F7FA]">Development and SEO, scoped as one engagement.</h1>
        <p className="mt-5 max-w-2xl text-lg text-[#A8B1C2] leading-relaxed">
          Every service below is delivered by the same team that builds the site — so
          technical SEO decisions get made during development, not discovered in an
          audit six months after launch.
        </p>
      </Section>

      <Section className="!pt-0">
        <h2 className="font-display text-2xl text-[#F5F7FA]">Development</h2>
        <ServiceGrid items={devServices} />
      </Section>

      <Section className="!pt-0">
        <h2 className="font-display text-2xl text-[#F5F7FA]">SEO</h2>
        <ServiceGrid items={seoServices} />
      </Section>
    </>
  );
}

function ServiceGrid({ items }: { items: typeof services }) {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((service) => (
        <Link
          key={service.slug}
          href={`/services/${service.slug}`}
          className="group flex flex-col rounded-md border border-[#202938] bg-[#111827] p-7 transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]"
        >
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#3B82F6]">
            {service.category === "development" ? "Development" : "SEO"}
          </span>
          <h3 className="mt-2 font-display text-xl text-[#F5F7FA] group-hover:text-[#60A5FA] transition-colors">{service.title}</h3>
          <p className="mt-2 flex-1 text-sm text-[#A8B1C2] leading-relaxed">{service.summary}</p>
          <span className="mt-5 text-sm font-medium text-[#A8B1C2] group-hover:text-[#60A5FA] transition-colors">
            View service →
          </span>
        </Link>
      ))}
    </div>
  );
}
