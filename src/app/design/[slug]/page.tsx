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
    <div style={{ backgroundColor: "var(--cream)", minHeight: "100vh" }}>
      <div style={{ position: "relative", height: "65vh", backgroundColor: "var(--espresso)" }}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          style={{ objectFit: "cover", opacity: 0.8 }}
          priority
          sizes="100vw"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(28,18,8,0.85) 0%, transparent 55%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "48px",
          }}
        >
          <Link
            href="/design"
            style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: "16px" }}
          >
            ← Design
          </Link>
          <h1
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(40px, 5vw, 68px)",
              fontWeight: 300,
              color: "#fff",
              margin: "0 0 8px",
              lineHeight: 1,
            }}
          >
            {project.title}
          </h1>
          <p style={{ fontSize: "11px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.5)", margin: 0 }}>
            {project.location} — {project.year}
          </p>
        </div>
      </div>

      <div style={{ padding: "80px 40px", maxWidth: "760px" }}>
        <p
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "24px",
            fontWeight: 400,
            lineHeight: 1.7,
            color: "var(--espresso)",
            marginBottom: "32px",
          }}
        >
          Designed with characteristic restraint, this collection embodies a
          philosophy of distillation — retaining only what is essential, and
          finding beauty in the integrity of materials and form.
        </p>
        <p style={{ fontSize: "14px", lineHeight: 2, color: "var(--text-muted)" }}>
          The work emerges from a sustained dialogue between maker and material.
          Each object is the result of a process of reduction — removing
          everything that is unnecessary until only the essential remains. The
          result is a collection that is both timeless and entirely contemporary.
        </p>
      </div>
    </div>
  );
}
