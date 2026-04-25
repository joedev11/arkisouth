import Image from "next/image";
import Link from "next/link";
import { designProjects } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return designProjects.map((p) => ({ slug: p.id }));
}

export default async function DesignProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = designProjects.find((p) => p.id === slug);
  if (!project) notFound();

  return (
    <div className="pt-20">
      <div className="px-6 md:px-10 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/design"
            className="text-[11px] tracking-[0.15em] uppercase text-[#999] hover:text-[#1a1a1a] transition-colors"
          >
            Design
          </Link>
          <span className="text-[#ccc]">/</span>
          <span className="text-[11px] tracking-[0.15em] uppercase text-[#1a1a1a]">
            {project.title}
          </span>
        </div>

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

        <div className="max-w-2xl">
          <h1 className="text-[22px] tracking-[0.05em] font-normal text-[#1a1a1a] mb-2">
            {project.title}
          </h1>
          <p className="text-[12px] tracking-[0.08em] text-[#999] mb-10">
            {project.location} — {project.year}
          </p>
          <p className="text-[13px] leading-[2] text-[#555] tracking-[0.02em]">
            Designed with characteristic restraint, this collection embodies
            Pawson's philosophy of distillation — retaining only what is
            essential, and finding beauty in the integrity of materials and form.
          </p>
        </div>
      </div>
    </div>
  );
}
