import Image from "next/image";
import Link from "next/link";
import { journalEntries } from "@/lib/data";

export default function JournalPage() {
  const hero = journalEntries[0];
  const rest = journalEntries.slice(1);

  return (
    <div style={{ backgroundColor: "var(--cream)" }}>

      {/* Hero — full viewport */}
      {hero && (
        <div style={{ position: "relative", height: "100vh", overflow: "hidden", backgroundColor: "var(--espresso)" }}>
          <Image
            src={hero.image}
            alt={hero.title}
            fill
            style={{ objectFit: "cover", opacity: 0.6 }}
            priority
            sizes="100vw"
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(28,18,8,0.9) 0%, transparent 55%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "80px 48px",
            }}
          >
            <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", margin: "0 0 12px" }}>
              {hero.month} {hero.year}
            </p>
            <h1
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "clamp(40px, 6vw, 80px)",
                fontWeight: 300,
                lineHeight: 0.95,
                color: "var(--cream)",
                margin: "0 0 20px",
                maxWidth: "700px",
                textTransform: "uppercase",
              }}
            >
              {hero.title}
            </h1>
            <p style={{ fontSize: "13px", lineHeight: 1.8, color: "rgba(242,235,224,0.65)", maxWidth: "480px", margin: "0 0 28px" }}>
              {hero.excerpt}
            </p>
            <Link
              href={`/journal/${hero.id}`}
              style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--cream)", textDecoration: "none", borderBottom: "1px solid rgba(242,235,224,0.5)", paddingBottom: "2px", width: "fit-content" }}
            >
              Read more →
            </Link>
          </div>
        </div>
      )}

      {/* Editorial pairs */}
      {rest.map((entry, i) => {
        const isEven = i % 2 === 0;
        return (
          <div
            key={entry.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              minHeight: "580px",
              backgroundColor: isEven ? "var(--cream)" : "var(--terracotta)",
            }}
          >
            {isEven ? (
              <>
                {/* Big image left */}
                <Link href={`/journal/${entry.id}`} style={{ textDecoration: "none", overflow: "hidden", display: "block" }} className="split-card">
                  <div style={{ position: "relative", width: "100%", height: "100%", minHeight: "580px" }}>
                    <Image src={entry.image} alt={entry.title} fill style={{ objectFit: "cover", transition: "transform 0.8s ease" }} sizes="50vw" className="split-img" />
                  </div>
                </Link>
                {/* Text right */}
                <div style={{ padding: "80px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--warm-brown)", margin: "0 0 20px" }}>
                    {entry.month} {entry.year}
                  </p>
                  <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(28px, 3.5vw, 46px)", fontWeight: 400, lineHeight: 1.05, color: "var(--espresso)", margin: "0 0 20px", textTransform: "uppercase" }}>
                    {entry.title}
                  </h2>
                  <p style={{ fontSize: "12px", lineHeight: 1.9, color: "var(--text-muted)", margin: "0 0 28px", maxWidth: "340px" }}>
                    {entry.excerpt.substring(0, 120)}…
                  </p>
                  <Link href={`/journal/${entry.id}`} style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--espresso)", textDecoration: "none", borderBottom: "1px solid var(--espresso)", paddingBottom: "2px", width: "fit-content" }}>
                    Read more →
                  </Link>
                </div>
              </>
            ) : (
              <>
                {/* Text left on terracotta */}
                <div style={{ padding: "80px 56px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(242,235,224,0.45)", margin: "0 0 20px" }}>
                    {entry.month} {entry.year}
                  </p>
                  <h2 style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(28px, 3.5vw, 50px)", fontWeight: 300, lineHeight: 1.0, color: "var(--cream)", margin: "0 0 20px", textTransform: "uppercase" }}>
                    {entry.title}
                  </h2>
                  <p style={{ fontSize: "12px", lineHeight: 1.9, color: "rgba(242,235,224,0.65)", margin: "0 0 28px", maxWidth: "320px" }}>
                    {entry.excerpt.substring(0, 120)}…
                  </p>
                  <Link href={`/journal/${entry.id}`} style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--cream)", textDecoration: "none", borderBottom: "1px solid rgba(242,235,224,0.5)", paddingBottom: "2px", width: "fit-content" }}>
                    Read more →
                  </Link>
                </div>
                {/* Big image right */}
                <Link href={`/journal/${entry.id}`} style={{ textDecoration: "none", overflow: "hidden", display: "block" }} className="split-card">
                  <div style={{ position: "relative", width: "100%", height: "100%", minHeight: "580px" }}>
                    <Image src={entry.image} alt={entry.title} fill style={{ objectFit: "cover", transition: "transform 0.8s ease" }} sizes="50vw" className="split-img" />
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
