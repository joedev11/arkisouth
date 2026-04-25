import Image from "next/image";
import Link from "next/link";
import { journalEntries } from "@/lib/data";

const allTags = [
  "abbey", "atmosphere", "barragan", "cistercian", "colour",
  "france", "light", "mexico", "mies van der rohe", "modernism",
  "monastery", "photography", "philosophy", "silence", "visual inventory",
];

export default function JournalPage() {
  return (
    <div className="pt-20">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-48 flex-shrink-0 px-10 py-10 border-r border-[#e8e8e8]">
          <p className="text-[10px] tracking-[0.15em] uppercase text-[#999] mb-4">Tags</p>
          <ul className="space-y-2">
            {allTags.map((tag) => (
              <li key={tag}>
                <button className="text-[11px] tracking-[0.05em] text-[#999] hover:text-[#1a1a1a] transition-colors lowercase">
                  {tag}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main content */}
        <div className="flex-1 px-6 md:px-10 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12 max-w-4xl">
            {journalEntries.map((entry) => (
              <Link
                key={entry.id}
                href={`/journal/${entry.id}`}
                className="group block"
              >
                <div className="relative overflow-hidden bg-[#f4f4f4] aspect-[3/2]">
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <div className="mt-4">
                  <p className="text-[10px] tracking-[0.15em] uppercase text-[#999] mb-1">
                    {entry.month} {entry.year}
                  </p>
                  <h2 className="text-[13px] tracking-[0.05em] font-normal text-[#1a1a1a] group-hover:opacity-60 transition-opacity">
                    {entry.title}
                  </h2>
                  <p className="text-[11px] leading-relaxed text-[#888] mt-2 line-clamp-3">
                    {entry.excerpt}
                  </p>
                  <span className="inline-block mt-3 text-[10px] tracking-[0.15em] uppercase text-[#1a1a1a] border-b border-[#1a1a1a] pb-px group-hover:opacity-60 transition-opacity">
                    Read more
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-16 flex items-center gap-2">
            {Array.from({ length: 6 }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`text-[11px] tracking-[0.1em] w-7 h-7 flex items-center justify-center transition-colors ${
                  page === 1
                    ? "text-[#1a1a1a]"
                    : "text-[#999] hover:text-[#1a1a1a]"
                }`}
              >
                {page}
              </button>
            ))}
            <span className="text-[#999] text-[11px] ml-1">...</span>
            <button className="text-[11px] tracking-[0.1em] text-[#999] hover:text-[#1a1a1a]">
              31
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
