import Image from "next/image";
import Link from "next/link";
import { journalEntries } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return journalEntries.map((e) => ({ slug: e.id }));
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = journalEntries.find((e) => e.id === slug);
  if (!entry) notFound();

  return (
    <div className="pt-20">
      <div className="px-6 md:px-10 py-10 max-w-2xl">
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/journal"
            className="text-[11px] tracking-[0.15em] uppercase text-[#999] hover:text-[#1a1a1a] transition-colors"
          >
            Journal
          </Link>
          <span className="text-[#ccc]">/</span>
          <span className="text-[11px] tracking-[0.15em] uppercase text-[#1a1a1a]">
            {entry.title}
          </span>
        </div>

        <p className="text-[10px] tracking-[0.15em] uppercase text-[#999] mb-4">
          {entry.date}
        </p>
        <h1 className="text-[22px] tracking-[0.05em] font-normal text-[#1a1a1a] mb-8">
          {entry.title}
        </h1>

        <div className="relative w-full aspect-[3/2] bg-[#f4f4f4] mb-10">
          <Image
            src={entry.image}
            alt={entry.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </div>

        <p className="text-[13px] leading-[2.2] text-[#555] tracking-[0.02em]">
          {entry.excerpt}
        </p>
        <p className="text-[13px] leading-[2.2] text-[#555] tracking-[0.02em] mt-6">
          There is a quality of silence in spaces that have been stripped of all
          that is superfluous — a silence that is not merely the absence of sound
          but a positive presence in its own right. This is what I have always
          sought in architecture: spaces that allow people to experience that
          quality of stillness.
        </p>

        <div className="mt-10 flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-[0.1em] uppercase text-[#999] border border-[#e8e8e8] px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
