import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { AgencyCard } from "@/components/directory/agency-card";
import { getIndustriesWithCounts, searchAgencies } from "@/lib/directory/public-queries";
import type { AgencySort } from "@/lib/directory/types";

export const metadata: Metadata = {
  title: "Search the Directory",
  robots: { index: false, follow: true },
};

const PAGE_SIZE = 20;

type SearchParams = { q?: string; industry?: string; sort?: string; page?: string };

export default async function DirectorySearchPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const page = Number(params.page ?? "1") || 1;
  const sort = (params.sort as AgencySort) ?? "relevance";

  const industries = await getIndustriesWithCounts();
  const selectedIndustry = industries.find((i) => i.slug === params.industry);

  const { agencies, total } = await searchAgencies({
    q: params.q,
    industryId: selectedIndustry?.id,
    sort,
    page,
    pageSize: PAGE_SIZE,
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <Section>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Directory", href: "/directory" }, { label: "Search", href: "/directory/search" }]} />
      <Eyebrow>Directory</Eyebrow>
      <h1 className="text-4xl sm:text-5xl text-[#F5F7FA]">Search Results</h1>

      <form action="/directory/search" className="mt-8 flex flex-wrap gap-3">
        <input
          type="text"
          name="q"
          defaultValue={params.q}
          placeholder="Search agencies…"
          className="min-w-[240px] flex-1 rounded-sm border border-[#202938] bg-[#111827] px-4 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6] transition-colors"
        />
        <select name="industry" defaultValue={params.industry ?? ""} className="rounded-sm border border-[#202938] bg-[#111827] px-3.5 py-2.5 text-sm text-[#F5F7FA] focus:border-[#3B82F6] focus:outline-none transition-colors">
          <option value="" className="bg-[#111827] text-[#F5F7FA]">All industries</option>
          {industries.map((i) => (
            <option key={i.slug} value={i.slug} className="bg-[#111827] text-[#F5F7FA]">{i.name}</option>
          ))}
        </select>
        <select name="sort" defaultValue={sort} className="rounded-sm border border-[#202938] bg-[#111827] px-3.5 py-2.5 text-sm text-[#F5F7FA] focus:border-[#3B82F6] focus:outline-none transition-colors">
          <option value="relevance" className="bg-[#111827] text-[#F5F7FA]">Relevance</option>
          <option value="rating" className="bg-[#111827] text-[#F5F7FA]">Rating</option>
          <option value="reviews" className="bg-[#111827] text-[#F5F7FA]">Reviews</option>
          <option value="recent" className="bg-[#111827] text-[#F5F7FA]">Recently Verified</option>
        </select>
        <button
          type="submit"
          className="rounded-sm bg-[#F5F7FA] px-6 py-2.5 text-sm font-semibold text-[#080B12] hover:bg-[#60A5FA] hover:shadow-[0_0_16px_rgba(96,165,250,0.35)] transition-all duration-200 active:scale-[0.99]"
        >
          Search
        </button>
      </form>

      <p className="mt-6 text-sm text-[#6B7280]">{total} {total === 1 ? "result" : "results"}</p>

      {agencies.length === 0 ? (
        <div className="mt-6 rounded-md border border-[#202938] bg-[#111827] p-6 text-[#A8B1C2]">
          No agencies match this search yet.
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {agencies.map((agency) => (
            <AgencyCard key={agency.id} agency={agency} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const query = new URLSearchParams();
            if (params.q) query.set("q", params.q);
            if (params.industry) query.set("industry", params.industry);
            query.set("sort", sort);
            query.set("page", String(p));
            return (
              <Link
                key={p}
                href={`/directory/search?${query.toString()}`}
                className={`rounded-sm border px-3.5 py-1.5 text-sm transition-colors ${
                  p === page
                    ? "border-transparent bg-[#F5F7FA] font-semibold text-[#080B12]"
                    : "border-[#202938] bg-[#111827] text-[#A8B1C2] hover:border-[#3B82F6] hover:text-[#60A5FA]"
                }`}
              >
                {p}
              </Link>
            );
          })}
        </div>
      )}
    </Section>
  );
}
