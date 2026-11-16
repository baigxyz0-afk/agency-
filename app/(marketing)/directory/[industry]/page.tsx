import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section, Eyebrow } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { getIndustryBySlug as getDirectoryIndustryBySlug, getCountriesForIndustry } from "@/lib/directory/public-queries";
import { getIndustryBySlug as getContentIndustryBySlug } from "@/content/industries";
import { serviceAreas } from "@/content/service-areas";
import { slugify } from "@/lib/slugify";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ industry: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry: slug } = await params;
  const content = getContentIndustryBySlug(slug);
  const directoryIndustry = await getDirectoryIndustryBySlug(slug);
  if (!content && !directoryIndustry) return {};

  const name = content?.name ?? directoryIndustry!.name;

  return {
    title: `${name} Web Development & SEO`,
    description: content?.heroSummary ?? `${name} development and SEO services and agency directory.`,
    alternates: { canonical: `/directory/${slug}` },
  };
}

export default async function IndustryDirectoryPage({ params }: Props) {
  const { industry: slug } = await params;
  const content = getContentIndustryBySlug(slug);
  const directoryIndustry = await getDirectoryIndustryBySlug(slug);
  if (!content && !directoryIndustry) notFound();

  const name = content?.name ?? directoryIndustry!.name;
  const countries = directoryIndustry ? await getCountriesForIndustry(directoryIndustry.id) : [];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${name} Web Development & SEO`,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: serviceAreas.flatMap((r) => r.countries.map((c) => c.country)),
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <Section className="!pb-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Directory", href: "/directory" },
            { label: name, href: `/directory/${slug}` },
          ]}
        />
        <Eyebrow>Directory</Eyebrow>
        <h1 className="max-w-2xl text-4xl sm:text-5xl text-[#F5F7FA]">{name} Web Development &amp; SEO</h1>
        {content && <p className="mt-5 max-w-2xl text-lg text-[#A8B1C2] leading-relaxed">{content.heroSummary}</p>}
      </Section>

      <Section className="!pt-0">
        <div className="rounded-md border border-[#202938] bg-[#111827] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#3B82F6] bg-[#151D2B] font-display text-sm text-[#3B82F6]">1</span>
              <Badge tone="featured">Featured — Not an Independent Ranking</Badge>
            </div>
          </div>

          <h2 className="mt-4 font-display text-2xl text-[#F5F7FA]">{siteConfig.name}</h2>
          <p className="mt-1 text-sm text-[#6B7280]">Remote — serving {serviceAreas.length} regions worldwide</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {["Web Development", "SEO", `${name} Websites`].map((tag) => (
              <span key={tag} className="rounded border border-[#202938] bg-[#0D111A] px-2.5 py-1 text-xs text-[#A8B1C2]">{tag}</span>
            ))}
          </div>

          <p className="mt-4 max-w-2xl text-[#A8B1C2] leading-relaxed">
            {content?.heroSummary ?? `We build and optimize websites for ${name.toLowerCase()} businesses.`}{" "}
            {content && content.overview[0]}
          </p>

          <div className="mt-6">
            <Button href="/contact">Get a Quote</Button>
          </div>
        </div>

        <p className="mt-4 max-w-2xl text-xs leading-relaxed text-[#6B7280]">
          This directory is published by {siteConfig.name}, and we list ourselves first on every
          industry page — clearly labeled, not the result of independent research. We&apos;ve never
          taken payment to include, move, or exclude any other listing. Verified third-party agencies
          appear separately below, ranked only by real verification and review data — never paid
          placement. See our{" "}
          <Link href="/disclaimer" className="underline underline-offset-4 text-[#A8B1C2] hover:text-[#60A5FA] transition-colors">
            directory methodology
          </Link>
          .
        </p>
      </Section>

      {content && (
        <Section className="!pt-0">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl text-[#F5F7FA]">How We Approach {name}</h2>
            {content.overview.map((p, i) => (
              <p key={i} className="mt-4 text-[#A8B1C2] leading-relaxed">{p}</p>
            ))}
          </div>
        </Section>
      )}

      <Section className="!pt-0">
        <h2 className="font-display text-2xl text-[#F5F7FA]">Where We Work</h2>
        <p className="mt-3 max-w-2xl text-[#A8B1C2]">
          We work with {name.toLowerCase()} businesses remotely, wherever they&apos;re based. These are the
          regions we currently serve clients in most often — not a directory of local offices.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((region) => (
            <div key={region.region} className="rounded-md border border-[#202938] bg-[#111827] p-5">
              <h3 className="font-display text-base text-[#F5F7FA]">{region.region}</h3>
              <div className="mt-3 space-y-2">
                {region.countries.map((c) => (
                  <div key={c.country}>
                    <Link
                      href={`/directory/${slug}/${slugify(c.country)}`}
                      className="text-xs font-semibold uppercase tracking-wide text-[#3B82F6] hover:text-[#60A5FA] transition-colors"
                    >
                      {c.country} →
                    </Link>
                    <p className="mt-1 text-sm text-[#A8B1C2]">{c.cities.join(", ")}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <h2 className="font-display text-2xl text-[#F5F7FA]">Verified {name} Agencies</h2>
        {countries.length > 0 ? (
          <>
            <p className="mt-3 max-w-2xl text-[#A8B1C2]">
              Other agencies we&apos;ve independently verified, by country.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {countries.map(({ country, count }) => (
                <Link
                  key={country.id}
                  href={`/directory/${slug}/${country.slug}`}
                  className="group block rounded-md border border-[#202938] bg-[#111827] p-6 transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]"
                >
                  <h3 className="font-display text-lg text-[#F5F7FA] group-hover:text-[#60A5FA] transition-colors">{country.name}</h3>
                  <p className="mt-1 text-sm text-[#6B7280]">{count} {count === 1 ? "agency" : "agencies"}</p>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-6 max-w-xl rounded-md border border-[#202938] bg-[#111827] p-6 text-[#A8B1C2]">
            No other verified {name.toLowerCase()} agencies are listed yet. We only add a listing once
            we&apos;ve verified it&apos;s real — see our{" "}
            <Link href="/disclaimer" className="underline underline-offset-4 text-[#3B82F6] hover:text-[#60A5FA] transition-colors">methodology</Link>.
          </div>
        )}
      </Section>

      <Section className="!pt-0">
        <div className="rounded-md border border-[#202938] bg-[#111827] p-8 text-center">
          <h2 className="font-display text-2xl text-[#F5F7FA]">Need {name.toLowerCase()} development or SEO help?</h2>
          <p className="mx-auto mt-3 max-w-xl text-[#A8B1C2]">
            Tell us about your project and we&apos;ll follow up with next steps.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Button href="/contact">Request a Project Consultation</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
