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
    <div style={{ backgroundColor: "var(--cream)", minHeight: "100vh" }}>
      {/* Hero image — full width */}
      <div style={{ position: "relative", height: "70vh", backgroundColor: "var(--espresso)" }}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          style={{ objectFit: "cover", opacity: 0.85 }}
          priority
          sizes="100vw"
        />
        {/* Title overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(28,18,8,0.8) 0%, transparent 50%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "48px",
          }}
        >
          <Link
            href="/architecture"
            style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: "16px" }}
          >
            ← Architecture
          </Link>
          <p style={{ fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", margin: "0 0 10px" }}>
            {project.category}
          </p>
          <h1
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(40px, 5vw, 72px)",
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

      {/* Content */}
      <div style={{ padding: "80px 40px", maxWidth: "900px" }}>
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
          This project represents an ongoing exploration of spatial essentials —
          the calibration of light, proportion, and material to create spaces of
          profound stillness.
        </p>
        <p style={{ fontSize: "14px", lineHeight: 2, color: "var(--text-muted)" }}>
          Every element has been reduced to its most essential form, allowing the
          architecture to speak through silence rather than ornament. The project
          draws on a deep understanding of place, climate, and the lives of those
          who inhabit the space — seeking to create an environment that is both
          timeless and entirely of its moment.
        </p>
      </div>

      {/* Additional images */}
      <div style={{ padding: "0 40px 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px", maxWidth: "1200px" }}>
        {[0, 1].map((i) => (
          <div key={i} style={{ position: "relative", aspectRatio: "4/3", backgroundColor: "var(--cream-dark)" }}>
            <Image
              src={project.image}
              alt={`${project.title} detail`}
              fill
              style={{ objectFit: "cover" }}
              sizes="50vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
