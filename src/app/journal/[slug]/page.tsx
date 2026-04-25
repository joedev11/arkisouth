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
    <div style={{ backgroundColor: "var(--cream)", minHeight: "100vh" }}>
      {/* Hero */}
      <div style={{ position: "relative", height: "60vh", backgroundColor: "var(--espresso)" }}>
        <Image
          src={entry.image}
          alt={entry.title}
          fill
          style={{ objectFit: "cover", opacity: 0.6 }}
          priority
          sizes="100vw"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(28,18,8,0.85) 0%, transparent 60%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "48px",
          }}
        >
          <Link
            href="/journal"
            style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: "16px" }}
          >
            ← Journal
          </Link>
          <p style={{ fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", margin: "0 0 10px" }}>
            {entry.date}
          </p>
          <h1
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 300,
              color: "#fff",
              margin: 0,
              lineHeight: 1,
              maxWidth: "700px",
            }}
          >
            {entry.title}
          </h1>
        </div>
      </div>

      {/* Article body */}
      <div style={{ padding: "80px 40px", maxWidth: "760px" }}>
        <p
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "26px",
            fontWeight: 400,
            lineHeight: 1.65,
            color: "var(--espresso)",
            marginBottom: "40px",
          }}
        >
          {entry.excerpt}
        </p>
        <div style={{ height: "1px", backgroundColor: "var(--border)", marginBottom: "40px" }} />
        <p style={{ fontSize: "14px", lineHeight: 2, color: "var(--text-muted)", marginBottom: "24px" }}>
          There is a quality of silence in spaces that have been stripped of all
          that is superfluous — a silence that is not merely the absence of sound
          but a positive presence in its own right. This is what architecture at
          its best can offer: spaces that allow people to experience that quality
          of stillness, and to feel its effect on both mind and body.
        </p>
        <p style={{ fontSize: "14px", lineHeight: 2, color: "var(--text-muted)" }}>
          The relationship between architecture and experience is ultimately
          personal — each visitor brings their own history and sensibility to any
          space. What the architect can control is the framework: the proportions,
          the quality of light, the choice of materials, and the sequence of
          spaces. Beyond that, the architecture must speak for itself.
        </p>

        {/* Tags */}
        <div style={{ marginTop: "48px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {entry.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "9px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                border: "1px solid var(--border)",
                padding: "5px 12px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
