import Image from "next/image";
import Link from "next/link";
import { designProjects } from "@/lib/data";

export default function DesignPage() {
  const hero = designProjects[0];
  const rest = designProjects.slice(1);

  return (
    <div style={{ backgroundColor: "var(--cream)" }}>

      {/* Hero */}
      {hero && (
        <div style={{ position: "relative", height: "100vh", overflow: "hidden", backgroundColor: "var(--espresso)" }}>
          <Image
            src={hero.image}
            alt={hero.title}
            fill
            style={{ objectFit: "cover", opacity: 0.7 }}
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
              padding: "80px 48px",
            }}
          >
            <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", margin: "0 0 12px" }}>
              Objects & Interiors
            </p>
            <h1
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "clamp(56px, 8vw, 100px)",
                fontWeight: 300,
                lineHeight: 0.9,
                color: "var(--cream)",
                margin: 0,
              }}
            >
              Design
            </h1>
          </div>
        </div>
      )}

      {/* Editorial pairs */}
      {rest.map((project, i) => {
        const isEven = i % 2 === 0;
        return (
          <div
            key={project.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              minHeight: "560px",
              backgroundColor: isEven ? "var(--cream)" : "var(--terracotta)",
            }}
          >
            {isEven ? (
              <>
                {/* Big image left */}
                <Link href={`/design/${project.id}`} style={{ textDecoration: "none", overflow: "hidden", display: "block" }} className="split-card">
                  <div style={{ position: "relative", width: "100%", height: "100%", minHeight: "560px" }}>
                    <Image src={project.image} alt={project.title} fill style={{ objectFit: "cover", transition: "transform 0.8s ease" }} sizes="50vw" className="split-img" />
                  </div>
                </Link>
                {/* Text right */}
                <div style={{ padding: "80px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--warm-brown)", margin: "0 0 20px" }}>
                    Design
                  </p>
                  <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(30px, 3.5vw, 48px)", fontWeight: 400, lineHeight: 1.05, color: "var(--espresso)", margin: "0 0 20px", textTransform: "uppercase" }}>
                    {project.title}
                  </h2>
                  <p style={{ fontSize: "12px", lineHeight: 1.9, color: "var(--text-muted)", margin: "0 0 28px", maxWidth: "340px" }}>
                    {project.location} — {project.year}. Designed with restraint, distilling form to its most essential expression.
                  </p>
                  <Link href={`/design/${project.id}`} style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--espresso)", textDecoration: "none", borderBottom: "1px solid var(--espresso)", paddingBottom: "2px", width: "fit-content" }}>
                    View project →
                  </Link>
                </div>
              </>
            ) : (
              <>
                {/* Text left on terracotta */}
                <div style={{ padding: "80px 56px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(30px, 3.5vw, 52px)", fontWeight: 300, lineHeight: 1.0, color: "var(--cream)", margin: "0 0 20px", textTransform: "uppercase" }}>
                    {project.title}
                  </h2>
                  <p style={{ fontSize: "12px", lineHeight: 1.9, color: "rgba(242,235,224,0.65)", margin: "0 0 28px", maxWidth: "320px" }}>
                    {project.location} — {project.year}. Every object reduced to its essential form.
                  </p>
                  <Link href={`/design/${project.id}`} style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--cream)", textDecoration: "none", borderBottom: "1px solid rgba(242,235,224,0.5)", paddingBottom: "2px", width: "fit-content" }}>
                    View project →
                  </Link>
                </div>
                {/* Big image right */}
                <Link href={`/design/${project.id}`} style={{ textDecoration: "none", overflow: "hidden", display: "block" }} className="split-card">
                  <div style={{ position: "relative", width: "100%", height: "100%", minHeight: "560px" }}>
                    <Image src={project.image} alt={project.title} fill style={{ objectFit: "cover", transition: "transform 0.8s ease" }} sizes="50vw" className="split-img" />
                  </div>
                </Link>
              </>
            )}
          </div>
        );
      })}

      <style>{`
        .split-card:hover .split-img { transform: scale(1.04); }
      `}</style>
    </div>
  );
}
