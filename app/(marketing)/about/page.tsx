import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us — Web Development & SEO Team",
  description: `Learn how ${siteConfig.name} combines full-stack Next.js development and technical SEO under one team to build fast, high-ranking websites.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us — Web Development & SEO Team | ${siteConfig.name}`,
    description: `Learn how ${siteConfig.name} combines full-stack Next.js development and technical SEO under one team to build fast, high-ranking websites.`,
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Section className="!pb-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />
        <Eyebrow>About</Eyebrow>
        <h1 className="max-w-2xl text-4xl sm:text-5xl text-[#F5F7FA]">One team for development and SEO.</h1>
        <p className="mt-5 max-w-2xl text-lg text-[#A8B1C2] leading-relaxed">
          {siteConfig.name} exists because development and SEO are usually sold as
          separate services by separate vendors, and the seam between them is where
          most websites lose performance, rankings, or both.
        </p>
      </Section>

      <Section className="!pt-0 space-y-14">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-[#F5F7FA]">Why development and SEO, together</h2>
          <p className="mt-4 text-[#A8B1C2] leading-relaxed">
            A developer optimizing for interface polish can ship a site that Google
            can&apos;t crawl properly. An SEO consultant working from the outside can
            recommend fixes a development team never implements correctly, or at all.
            We run both disciplines inside the same team and the same project plan, so
            decisions get made once, by people who understand both the code and the
            ranking factors it affects.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl text-[#F5F7FA]">Development philosophy</h2>
            <p className="mt-4 text-[#A8B1C2] leading-relaxed">
              We build on a small, deliberately chosen stack — Next.js, TypeScript,
              PostgreSQL — rather than the widest possible list of frameworks. Fewer
              moving parts means fewer places for a project to break, and a codebase
              your own team (or the next agency) can actually understand.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-[#F5F7FA]">SEO philosophy</h2>
            <p className="mt-4 text-[#A8B1C2] leading-relaxed">
              Technical SEO is infrastructure, not a checklist run after launch.
              Structured data, sitemap architecture, and Core Web Vitals are part of
              the build from the first commit. Content and keyword strategy follow
              search intent — we don&apos;t write pages to satisfy a keyword density
              target no algorithm has used in years.
            </p>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#F5F7FA]">Values</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <ValueCard
              title="Evidence over claims"
              body="We don't promise specific rankings or guaranteed results — no one legitimately can. We report what's measurable and explain our reasoning."
            />
            <ValueCard
              title="One accountable team"
              body="No handoff between a design vendor, a dev shop, and an SEO consultant pointing fingers at each other when something underperforms."
            />
            <ValueCard
              title="Documented process"
              body="Every engagement follows the same six-step process, published on our Process page — not a different pitch for every prospect."
            />
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl text-[#F5F7FA]">Working methodology</h2>
          <p className="mt-4 max-w-3xl text-[#A8B1C2] leading-relaxed">
            Every engagement moves through discovery, strategy, design, development,
            SEO and optimization, then launch and growth — detailed on the{" "}
            <Link href="/process" className="underline underline-offset-4 decoration-[#202938] text-[#3B82F6] hover:text-[#60A5FA] transition-colors">
              Process page
            </Link>
            . Communication is structured around defined milestones and review windows
            rather than open-ended, unscoped check-ins.
          </p>
        </div>

        <div className="rounded-md border border-[#202938] bg-[#111827] p-8 text-center">
          <h2 className="font-display text-2xl text-[#F5F7FA]">Want to talk through a project?</h2>
          <div className="mt-6 flex justify-center gap-4">
            <Button href="/contact">Start a Project</Button>
            <Button href="/process" variant="secondary">See Our Process</Button>
          </div>
        </div>
      </Section>
    </>
  );
}

function ValueCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-md border border-[#202938] bg-[#111827] p-6 transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]">
      <h3 className="font-display text-lg text-[#F5F7FA]">{title}</h3>
      <p className="mt-2 text-sm text-[#A8B1C2] leading-relaxed">{body}</p>
    </div>
  );
}
