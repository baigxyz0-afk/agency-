import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectGraphic } from "@/components/portfolio/project-graphic";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { portfolioProjects } from "@/content/portfolio";
import { processSteps } from "@/content/process";
import { siteStats } from "@/content/site-stats";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Full-Stack Development & SEO Agency` },
  description:
    "Professional full-stack web development, web applications, e-commerce, mobile apps, technical SEO and digital growth services for businesses worldwide.",
  alternates: { canonical: "/" },
};

const devServices = services.filter((s) => s.category === "development").slice(0, 6);
const seoServices = services.filter((s) => s.category === "seo").slice(0, 6);
const availableStats = siteStats.filter((s) => s.value !== null);

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-[#202938] bg-[#080B12]">
        <div className="container-agency grid gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Eyebrow>Full-Stack Development &amp; SEO Agency</Eyebrow>
            <h1 className="text-balance text-4xl leading-[1.08] text-[#F5F7FA] sm:text-5xl lg:text-[3.4rem]">
              Full-Stack Development &amp; SEO for Businesses <span className="text-[#3B82F6]">Ready to Grow</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[#A8B1C2] leading-relaxed">
              We design, build, optimize, and scale high-performance websites, web
              applications, and digital platforms — with development and SEO
              working from the same plan instead of two disconnected teams.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/contact">Start a Project</Button>
              <Button href="/work" variant="secondary">View Our Work</Button>
            </div>
          </div>

          <BrowserMockup />
        </div>
      </section>

      {/* Trust */}
      <Section className="border-b border-[#202938] bg-[#080B12] !py-14">
        {availableStats.length > 0 ? (
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {availableStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-[#F5F7FA]">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-sm text-[#6B7280]">{stat.label}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            <TrustStatement
              title="One team, not a handoff"
              body="Design, engineering, and SEO worked by the same team from discovery through launch."
            />
            <TrustStatement
              title="Built on a modern stack"
              body="Next.js, TypeScript, and structured data from the first commit — not bolted on before launch."
            />
            <TrustStatement
              title="Transparent methodology"
              body="Every engagement follows a documented six-step process, published on our Process page."
            />
          </div>
        )}
      </Section>

      {/* Services */}
      <Section className="bg-[#080B12]">
        <div className="max-w-2xl">
          <Eyebrow>Services</Eyebrow>
          <h2 className="text-3xl sm:text-4xl text-[#F5F7FA]">Development and SEO, under one roof.</h2>
          <p className="mt-4 text-[#A8B1C2] leading-relaxed">
            Two disciplines that are usually sold separately, and usually suffer for it.
            We run them as one engagement so the site that gets built is also the site
            that ranks.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...devServices.slice(0, 3), ...seoServices.slice(0, 3)].map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col rounded-md border border-[#202938] bg-[#111827] p-7 transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]"
            >
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#3B82F6]">
                {service.category === "development" ? "Development" : "SEO"}
              </span>
              <h3 className="mt-3 font-display text-xl text-[#F5F7FA] group-hover:text-[#60A5FA] transition-colors">{service.title}</h3>
              <p className="mt-2 flex-1 text-sm text-[#A8B1C2] leading-relaxed">{service.summary}</p>
              <span className="mt-5 text-sm font-medium text-[#A8B1C2] group-hover:text-[#60A5FA] transition-colors">
                Learn more →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Button href="/services" variant="secondary">View All Services</Button>
        </div>
      </Section>

      {/* Development expertise */}
      <Section className="border-y border-[#202938] bg-[#080B12]">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Development Expertise</Eyebrow>
            <h2 className="text-3xl sm:text-4xl text-[#F5F7FA]">A stack chosen for speed and longevity.</h2>
            <p className="mt-4 max-w-md text-[#A8B1C2] leading-relaxed">
              We standardize on a small set of technologies we can stand behind in
              production, not the widest possible list of buzzwords.
            </p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-2">
            <ExpertiseGroup title="Frontend" items={["Next.js", "React", "TypeScript", "Tailwind CSS"]} />
            <ExpertiseGroup title="Backend" items={["Node.js", "REST APIs", "Server Actions", "Authentication"]} />
            <ExpertiseGroup title="Database" items={["PostgreSQL", "Supabase", "Prisma"]} />
            <ExpertiseGroup title="Infrastructure" items={["Vercel", "GitHub", "CI/CD", "CDN & Monitoring"]} />
          </dl>
        </div>
      </Section>

      {/* SEO expertise */}
      <Section className="bg-[#080B12]">
        <Eyebrow>SEO Expertise</Eyebrow>
        <h2 className="max-w-xl text-3xl sm:text-4xl text-[#F5F7FA]">SEO built into the platform, not layered on after.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <SeoPillar
            title="Technical SEO"
            items={["Crawlability", "Indexation", "Schema", "Core Web Vitals"]}
            href="/services/technical-seo"
          />
          <SeoPillar
            title="On-Page SEO"
            items={["Keyword mapping", "Search intent", "Content structure", "Metadata"]}
            href="/services/technical-seo"
          />
          <SeoPillar
            title="Local SEO"
            items={["Location pages", "Google Business Profile", "Citations", "Local schema"]}
            href="/services/local-seo"
          />
          <SeoPillar
            title="E-commerce SEO"
            items={["Category optimization", "Product SEO", "Faceted navigation", "Internal linking"]}
            href="/services/ecommerce-seo"
          />
        </div>
      </Section>

      {/* Industries */}
      <Section className="border-y border-[#202938] bg-[#080B12]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Industries</Eyebrow>
            <h2 className="text-3xl sm:text-4xl text-[#F5F7FA]">Built for how each industry actually converts.</h2>
          </div>
          <Button href="/industries" variant="secondary">All Industries</Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.slice(0, 6).map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group rounded-md border border-[#202938] bg-[#111827] p-6 transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]"
            >
              <h3 className="font-display text-lg text-[#F5F7FA] group-hover:text-[#60A5FA] transition-colors">{industry.name}</h3>
              <p className="mt-2 text-sm text-[#A8B1C2] line-clamp-3 leading-relaxed">{industry.heroSummary}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Portfolio preview */}
      <Section className="bg-[#080B12]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Selected Work</Eyebrow>
            <h2 className="text-3xl sm:text-4xl text-[#F5F7FA]">Demonstration projects</h2>
            <p className="mt-3 max-w-xl text-[#A8B1C2] leading-relaxed">
              The projects below are demonstration builds illustrating our approach and
              technology choices, not completed client engagements.
            </p>
          </div>
          <Button href="/work" variant="secondary">View Work</Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.slice(0, 3).map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block rounded-md border border-[#202938] bg-[#111827] overflow-hidden transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]"
            >
              <ProjectGraphic category={project.category} className="aspect-[4/3]" />
              <div className="p-6">
                <Badge tone="demo">Demo Project</Badge>
                <h3 className="mt-3 font-display text-lg text-[#F5F7FA] group-hover:text-[#60A5FA] transition-colors">{project.title}</h3>
                <p className="mt-2 text-sm text-[#A8B1C2]">{project.industry}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Process teaser */}
      <Section className="border-y border-[#202938] bg-[#080B12]">
        <Eyebrow>Process</Eyebrow>
        <h2 className="max-w-xl text-3xl sm:text-4xl text-[#F5F7FA]">A documented six-step process.</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step) => (
            <div
              key={step.slug}
              className="rounded-md border border-[#202938] bg-[#111827] p-6 transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]"
            >
              <span className="font-display text-2xl text-[#3B82F6] font-semibold">{step.number}</span>
              <h3 className="mt-2 font-display text-lg text-[#F5F7FA]">{step.title}</h3>
              <p className="mt-2 text-sm text-[#A8B1C2] leading-relaxed">{step.summary}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/process" variant="secondary">See the Full Process</Button>
        </div>
      </Section>

      {/* CTA */}
      <Section className="!py-20 text-center bg-[#080B12]">
        <h2 className="mx-auto max-w-2xl text-balance text-3xl sm:text-4xl text-[#F5F7FA]">
          Ready to discuss a website, application, or SEO engagement?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[#A8B1C2] leading-relaxed">
          Tell us what you&apos;re building or what&apos;s underperforming — we&apos;ll follow up
          with next steps.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/contact">Request a Project Consultation</Button>
          <Button href="/services/seo-audits" variant="secondary">Get an SEO Audit</Button>
        </div>
      </Section>
    </>
  );
}

function TrustStatement({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-l-2 border-[#3B82F6] pl-5">
      <h3 className="font-display text-lg text-[#F5F7FA]">{title}</h3>
      <p className="mt-1.5 text-sm text-[#A8B1C2] leading-relaxed">{body}</p>
    </div>
  );
}

function ExpertiseGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-[0.14em] uppercase text-[#3B82F6]">{title}</dt>
      <dd className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded border border-[#202938] bg-[#111827] px-3 py-1.5 text-sm text-[#A8B1C2] transition-colors hover:border-[#3B82F6] hover:text-[#F5F7FA]"
          >
            {item}
          </span>
        ))}
      </dd>
    </div>
  );
}

function SeoPillar({ title, items, href }: { title: string; items: string[]; href: string }) {
  return (
    <Link
      href={href}
      className="group block rounded-md border border-[#202938] bg-[#111827] p-6 transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]"
    >
      <h3 className="font-display text-lg text-[#F5F7FA] group-hover:text-[#60A5FA] transition-colors">{title}</h3>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-[#A8B1C2]">
            <span className="h-1 w-1 rounded-full bg-[#3B82F6]" />
            {item}
          </li>
        ))}
      </ul>
    </Link>
  );
}

function BrowserMockup() {
  return (
    <div className="relative">
      <div className="rounded-lg border border-[#202938] bg-[#111827] shadow-[0_20px_50px_rgba(8,11,18,0.7)] overflow-hidden">
        {/* Top window bar */}
        <div className="flex items-center justify-between border-b border-[#202938] bg-[#0D111A] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#202938]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#202938]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#202938]" />
          </div>
          <div className="flex items-center gap-2 rounded bg-[#111827] px-3 py-1 border border-[#151D2B] text-[11px] text-[#A8B1C2]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
            fieldstonedigital.com/analytics
          </div>
          <div className="text-[11px] text-[#6B7280]">v2.4</div>
        </div>

        {/* Dashboard surface */}
        <div className="bg-[#0D111A] p-5 space-y-3.5">
          {/* Metrics row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded border border-[#202938] bg-[#111827] p-3">
              <span className="text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">Performance</span>
              <p className="mt-1 font-display text-lg text-[#F5F7FA]">99.8%</p>
              <div className="mt-1 flex items-center gap-1 text-[10px] text-[#60A5FA]">
                <span>↑ 14.2%</span>
                <span className="text-[#6B7280]">TTFB</span>
              </div>
            </div>
            <div className="rounded border border-[#202938] bg-[#111827] p-3">
              <span className="text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">Organic SEO</span>
              <p className="mt-1 font-display text-lg text-[#F5F7FA]">42.8k</p>
              <div className="mt-1 flex items-center gap-1 text-[#60A5FA]">
                <span>↑ 28.4%</span>
                <span className="text-[#6B7280]">clicks</span>
              </div>
            </div>
            <div className="rounded border border-[#202938] bg-[#111827] p-3">
              <span className="text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">Index Rate</span>
              <p className="mt-1 font-display text-lg text-[#F5F7FA]">100%</p>
              <div className="mt-1 flex items-center gap-1 text-[#3B82F6]">
                <span>Verified</span>
              </div>
            </div>
          </div>

          {/* Deployment info & build health */}
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2 rounded border border-[#202938] bg-[#111827] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#F5F7FA]">Production Deployment</span>
                <span className="rounded bg-[#151D2B] px-2 py-0.5 text-[10px] font-medium text-[#60A5FA] border border-[#202938]">Active</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#151D2B] overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA]" />
              </div>
              <div className="flex justify-between text-[11px] text-[#A8B1C2]">
                <span>Next.js · Edge Runtime</span>
                <span className="text-[#6B7280]">12ms TTFB</span>
              </div>
            </div>
            <div className="rounded border border-[#202938] bg-[#111827] p-3 flex flex-col justify-between">
              <span className="text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">Build Status</span>
              <div>
                <p className="text-sm font-semibold text-[#F5F7FA]">Optimized</p>
                <p className="text-[10px] text-[#A8B1C2]">Zero CLS / INP Pass</p>
              </div>
            </div>
          </div>

          {/* Bar chart area */}
          <div className="rounded border border-[#202938] bg-[#111827] p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-[#F5F7FA]">Search Visibility &amp; Performance</span>
              <div className="flex items-center gap-3 text-[10px] text-[#A8B1C2]">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                  Optimization
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
                  Growth
                </span>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-2 pt-2 items-end h-20">
              {[
                { h: "60%", alt: "45%" },
                { h: "75%", alt: "60%" },
                { h: "90%", alt: "70%" },
                { h: "82%", alt: "68%" },
                { h: "96%", alt: "85%" },
                { h: "100%", alt: "92%" },
              ].map((bar, i) => (
                <div key={i} className="flex h-full flex-col justify-end gap-1">
                  <div
                    className="w-full rounded-t-sm bg-[#60A5FA]/40 transition-all hover:bg-[#60A5FA]"
                    style={{ height: bar.alt }}
                  />
                  <div
                    className="w-full rounded-t-sm bg-[#3B82F6] transition-all hover:bg-[#60A5FA]"
                    style={{ height: bar.h }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -bottom-4 -right-4 hidden rounded-lg border border-[#202938] bg-[#111827] px-4 py-3 text-[#F5F7FA] shadow-[0_10px_30px_rgba(8,11,18,0.8)] sm:flex sm:items-center sm:gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#151D2B] border border-[#202938] text-[#3B82F6]">
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <p className="text-[11px] font-medium tracking-wide uppercase text-[#A8B1C2]">Core Web Vitals</p>
          <p className="font-display text-base text-[#F5F7FA]">All Green · 100/100</p>
        </div>
      </div>
    </div>
  );
}
