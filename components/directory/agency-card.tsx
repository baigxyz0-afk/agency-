import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Agency } from "@/lib/directory/types";

export function AgencyCard({ agency }: { agency: Agency }) {
  return (
    <Link
      href={`/directory/agency/${agency.slug}`}
      className="group block rounded-md border border-[#202938] bg-[#111827] p-6 transition-all duration-200 hover:border-[#3B82F6] hover:-translate-y-1 hover:shadow-[0_4px_24px_rgba(59,130,246,0.12)]"
    >
      <div className="flex flex-wrap items-center gap-2">
        {agency.is_featured && <Badge tone="featured">Featured Partner</Badge>}
        {agency.is_sponsored && <Badge tone="sponsored">Sponsored</Badge>}
      </div>
      <h3 className="mt-3 font-display text-lg text-[#F5F7FA] group-hover:text-[#60A5FA] transition-colors">{agency.name}</h3>
      {agency.location && (
        <p className="mt-1 text-sm text-[#6B7280]">
          {agency.location.city.name}, {agency.location.region.name}, {agency.location.country.name}
        </p>
      )}
      {agency.description && <p className="mt-3 text-sm text-[#A8B1C2] line-clamp-2 leading-relaxed">{agency.description}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
        {agency.rating != null && (
          <span className="font-medium text-[#3B82F6]">
            ★ {agency.rating.toFixed(1)} <span className="text-[#6B7280]">({agency.review_count})</span>
          </span>
        )}
        {agency.industries.slice(0, 3).map((i) => (
          <span key={i.id} className="rounded border border-[#151D2B] bg-[#0D111A] px-2 py-0.5 text-[#A8B1C2]">
            {i.name}
          </span>
        ))}
      </div>
    </Link>
  );
}
