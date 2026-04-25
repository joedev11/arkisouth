import Image from "next/image";
import Link from "next/link";
import { designProjects } from "@/lib/data";

export default function DesignPage() {
  return (
    <div className="pt-20">
      <div className="px-6 md:px-10 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {designProjects.map((project) => (
            <Link
              key={project.id}
              href={`/design/${project.id}`}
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
