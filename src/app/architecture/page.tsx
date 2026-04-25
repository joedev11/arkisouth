"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { architectureProjects } from "@/lib/data";

const categories = ["All", "Commercial", "Cultural", "Religious", "Residential"] as const;
type FilterCategory = (typeof categories)[number];

export default function ArchitecturePage() {
  const [active, setActive] = useState<FilterCategory>("All");

  const filtered =
    active === "All"
      ? architectureProjects
      : architectureProjects.filter((p) => p.category === active);

  return (
    <div className="pt-20">
      {/* Category filter */}
      <div className="px-6 md:px-10 py-6 border-b border-[#e8e8e8]">
        <ul className="flex flex-wrap gap-6">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setActive(cat)}
                className={`text-[11px] tracking-[0.15em] uppercase transition-opacity ${
                  active === cat ? "opacity-100" : "opacity-40 hover:opacity-100"
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Projects grid */}
      <div className="px-6 md:px-10 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/architecture/${project.id}`}
              className="group block"
            >
              <div className="relative overflow-hidden bg-[#f4f4f4] aspect-[4/3]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="mt-4">
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#999] mb-1">
                  {project.category}
                </p>
                <h2 className="text-[13px] tracking-[0.05em] font-normal text-[#1a1a1a] group-hover:opacity-60 transition-opacity">
                  {project.title}
                </h2>
                <p className="text-[11px] tracking-[0.05em] text-[#999] mt-0.5">
                  {project.location}, {project.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
