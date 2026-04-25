import Image from "next/image";
import Link from "next/link";
import { architectureProjects } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return architectureProjects.map((p) => ({ slug: p.id }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = architectureProjects.find((p) => p.id === slug);
  if (!project) notFound();

  return (
    <div className="pt-20">
      <div className="px-6 md:px-10 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/architecture"
            className="text-[11px] tracking-[0.15em] uppercase text-[#999] hover:text-[#1a1a1a] transition-colors"
          >
            Architecture
          </Link>
          <span className="text-[#ccc]">/</span>
          <span className="text-[11px] tracking-[0.15em] uppercase text-[#1a1a1a]">
            {project.title}
          </span>
        </div>

        {/* Hero image */}
        <div className="relative w-full aspect-[16/9] bg-[#f4f4f4] mb-10">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>

        {/* Project info */}
        <div className="max-w-2xl">
          <p className="text-[10px] tracking-[0.15em] uppercase text-[#999] mb-2">
            {project.category}
          </p>
          <h1 className="text-[22px] tracking-[0.05em] font-normal text-[#1a1a1a] mb-2">
            {project.title}
          </h1>
          <p className="text-[12px] tracking-[0.08em] text-[#999] mb-10">
            {project.location} — {project.year}
          </p>
          <p className="text-[13px] leading-[2] text-[#555] tracking-[0.02em]">
            This project represents John Pawson's ongoing exploration of spatial
            essentials — the calibration of light, proportion, and material to
            create spaces of profound stillness. Every element has been reduced to
            its most essential form, allowing the architecture to speak through
            silence rather than ornament.
          </p>
        </div>

        {/* Additional images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 max-w-4xl">
          {[1, 2].map((i) => (
            <div key={i} className="relative aspect-[4/3] bg-[#f4f4f4]">
              <Image
                src={project.image}
                alt={`${project.title} detail ${i}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
