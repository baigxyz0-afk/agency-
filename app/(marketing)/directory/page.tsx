import Link from "next/link";
import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { AgencyCard } from "@/components/directory/agency-card";
import { getFeaturedAgencies } from "@/lib/directory/public-queries";
import { industries } from "@/content/industries";
import { serviceAreas } from "@/content/service-areas";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Directory",
  description: "Development and SEO services by industry and location, plus a directory of verified agencies.",
  alternates: { canonical: "/directory" },
};

export default async function DirectoryPage() {
  const featured = await getFeaturedAgencies();

  const websiteSearchJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: `${siteConfig.url}/directory`,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/directory/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <JsonLd data={websiteSearchJsonLd} />
      <Section className="!pb-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Directory", href: "/directory" }]} />
        <Eyebrow>Directory</Eyebrow>
        <h1 className="max-w-2xl text-4xl sm:text-5xl text-[#F5F7FA]">Development and SEO help, by industry.</h1>
        <p className="mt-5 max-w-2xl text-lg text-[#A8B1C2] leading-relaxed">
          Browse by industry to see how we approach it and where we work, or search the
          directory for other verified agencies. Nothing here is fabricated — see our{" "}
          <Link href="/disclaimer" className="underline underline-offset-4 decoration-[#202938] text-[#3B82F6] hover:text-[#60A5FA] transition-colors">
            directory methodology
          </Link>
          .
        </p>

        <form action="/directory/search" className="mt-8 flex max-w-xl gap-3">
          <input
            type="text"
            name="q"
            placeholder="Search agencies, industries, or locations…"
            className="flex-1 rounded-sm border border-[#202938] bg-[#111827] px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6] transition-colors"
          />
          <button
            type="submit"
            className="rounded-sm bg-[#F5F7FA] px-6 py-3 text-sm font-semibold text-[#080B12] hover:bg-[#60A5FA] hover:shadow-[0_0_16px_rgba(96,165,250,0.35)] transition-all duration-200 active:scale-[0.99]"
          >
            Search
          </button>
        </form>
      </Section>

      <Section className="!pt-0">
        <h2 className="font-display text-2xl text-[#F5F7FA]">Areas We Work In</h2>
        <p className="mt-3 max-w-2xl text-[#A8B1C2]">
          We serve clients remotely across these regions, for any of the industries below —
          not a directory of local offices.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((region) => (
            <div key={region.region} className="rounded-md border border-[#202938] bg-[#111827] p-5">
              <h3 className="font-display text-base text-[#F5F7FA]">{region.region}</h3>
              <div className="mt-3 space-y-2">
                {region.countries.map((c) => (
                  <div key={c.country}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#3B82F6]">{c.country}</p>
                    <p className="mt-1 text-sm text-[#A8B1C2]">{c.cities.join(", ")}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {featured.length > 0 && (
        <Section className="!pt-0">
          <h2 className="font-display text-2xl text-[#F5F7FA]">Featured Agencies</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((agency) => (
              <AgencyCard key={agency.id} agency={agency} />
            ))}
          </div>
        </Section>
      )}

      <Section className="!pt-0">
        <h2 className="font-display text-2xl text-[#F5F7FA]">Browse by Industry</h2>
        <p className="mt-3 max-w-2xl text-[#A8B1C2]">
          Each page covers our approach for that industry and the regions we work in.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/directory/${industry.slug}`}
              className="group block rounded-md border border-[#202938] bg-[#111827] p-6 transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]"
            >
              <h3 className="font-display text-lg text-[#F5F7FA] group-hover:text-[#60A5FA] transition-colors">{industry.name}</h3>
              <p className="mt-1 text-sm text-[#A8B1C2] line-clamp-2 leading-relaxed">{industry.heroSummary}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
