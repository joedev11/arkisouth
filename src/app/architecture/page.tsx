"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { architectureProjects } from "@/lib/data";

const services = [
  "New Construction",
  "Full Home Remodels",
  "Full Furniture & Styling",
  "Interior Architecture",
  "Space Planning",
];

export default function ArchitecturePage() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Commercial", "Cultural", "Religious", "Residential"];

  const filtered =
    filter === "All"
      ? architectureProjects
      : architectureProjects.filter((p) => p.category === filter);

  const hero = architectureProjects[0];
  const featured = architectureProjects[1];
  const accent = architectureProjects[2];

  return (
    <div style={{ backgroundColor: "var(--cream)" }}>

      {/* ── SECTION 1: Hero ── */}
      <div
        style={{
          position: "relative",
          height: "100vh",
          overflow: "hidden",
          backgroundColor: "var(--espresso)",
        }}
      >
        <Image
          src={hero.image}
          alt={hero.title}
          fill
          style={{ objectFit: "cover", opacity: 0.55 }}
          priority
          sizes="100vw"
        />
        {/* Dark overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(28,18,8,0.45)" }} />

        {/* Centered text */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "40px",
          }}
        >
          <h1
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(36px, 5.5vw, 72px)",
              fontWeight: 400,
              lineHeight: 1.15,
              color: "#fff",
              margin: "0 0 32px",
              maxWidth: "700px",
            }}
          >
            Crafting spaces defined by{" "}
            <em style={{ fontStyle: "italic", fontWeight: 300 }}>
              light, stillness, and purpose.
            </em>
          </h1>
          <Link
            href="#work"
            style={{
              fontSize: "9px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#fff",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.6)",
              padding: "10px 24px",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              transition: "all 0.2s",
            }}
          >
            View Work &nbsp;→
          </Link>
        </div>
      </div>

      {/* ── SECTION 2: Cream — tall image left / quote + small image right ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          backgroundColor: "var(--cream)",
          minHeight: "640px",
        }}
      >
        {/* Left — tall portrait image */}
        <div style={{ position: "relative", overflow: "hidden", minHeight: "640px" }}>
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            style={{ objectFit: "cover" }}
            sizes="50vw"
          />
        </div>

        {/* Right — small image top-right + quote + body + CTA */}
        <div
          style={{
            padding: "60px 56px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Small accent image top-right */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ position: "relative", width: "160px", aspectRatio: "4/3", overflow: "hidden", backgroundColor: "var(--cream-dark)" }}>
              <Image
                src={accent.image}
                alt={accent.title}
                fill
                style={{ objectFit: "cover" }}
                sizes="160px"
              />
            </div>
          </div>

          {/* Quote + body */}
          <div style={{ maxWidth: "400px" }}>
            <p
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "clamp(22px, 2.5vw, 32px)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.45,
                color: "var(--espresso)",
                margin: "0 0 24px",
              }}
            >
              We believe great architecture is more than beautiful — it is meant to be inhabited, felt, and remembered.
            </p>
            <p
              style={{
                fontSize: "12px",
                lineHeight: 1.9,
                color: "var(--text-muted)",
                margin: "0 0 32px",
              }}
            >
              ArkiSouth approaches every project as a process of distillation —
              removing the unnecessary until only the essential remains. Each
              space blends timeless proportion with a deeply considered material
              palette, creating interiors that are elevated yet approachable.
            </p>
            <Link
              href="/office"
              style={{
                fontSize: "9px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--espresso)",
                textDecoration: "none",
                border: "1px solid rgba(28,18,8,0.4)",
                padding: "10px 22px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              About Us &nbsp;→
            </Link>
          </div>
        </div>
      </div>

      {/* ── SECTION 3: Dark — services list left / photo mosaic right ── */}
      <div
        id="work"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.6fr",
          backgroundColor: "var(--espresso)",
          minHeight: "700px",
        }}
      >
        {/* Left — heading + service list + CTA */}
        <div
          style={{
            padding: "72px 56px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "clamp(32px, 4vw, 56px)",
                fontWeight: 300,
                fontStyle: "italic",
                lineHeight: 1.1,
                color: "var(--cream)",
                margin: "0 0 48px",
              }}
            >
              Ways We Can
              <br />
              Work Together
            </h2>

            {/* Service list */}
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 40px" }}>
              {services.map((s) => (
                <li
                  key={s}
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(242,235,224,0.6)",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(242,235,224,0.12)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  {s}
                  <span style={{ color: "rgba(242,235,224,0.3)", fontSize: "10px" }}>—</span>
                </li>
              ))}
            </ul>

            <p style={{ fontSize: "11px", lineHeight: 1.9, color: "rgba(242,235,224,0.45)", margin: "0 0 32px", maxWidth: "300px" }}>
              ArkiSouth offers personalised design services that bring your
              vision to life — from concept through to completion. Every project
              is designed to reflect your unique story.
            </p>
          </div>

          {/* Filter + CTA */}
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    background: filter === cat ? "var(--terracotta)" : "transparent",
                    color: filter === cat ? "#fff" : "rgba(242,235,224,0.5)",
                    border: "1px solid rgba(242,235,224,0.2)",
                    padding: "6px 14px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
            <Link
              href="#work"
              style={{
                fontSize: "9px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--cream)",
                textDecoration: "none",
                border: "1px solid rgba(242,235,224,0.4)",
                padding: "10px 22px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              View Services &nbsp;→
            </Link>
          </div>
        </div>

        {/* Right — photo mosaic */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridAutoRows: "160px",
            gap: "3px",
            padding: "3px",
            overflow: "hidden",
          }}
        >
          {filtered.slice(0, 9).map((project, i) => (
            <Link
              key={project.id}
              href={`/architecture/${project.id}`}
              style={{
                textDecoration: "none",
                display: "block",
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#3A2510",
                gridRow: i === 0 || i === 4 ? "span 2" : "span 1",
              }}
              className="mosaic-card"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                style={{ objectFit: "cover", transition: "transform 0.7s ease" }}
                sizes="(max-width: 768px) 33vw, 20vw"
                className="mosaic-img"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(28,18,8,0.7) 0%, transparent 60%)",
                  opacity: 0,
                  transition: "opacity 0.3s",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "12px",
                }}
                className="mosaic-overlay"
              >
                <p style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "13px", color: "#fff", margin: 0, lineHeight: 1.2 }}>
                  {project.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .mosaic-card:hover .mosaic-img { transform: scale(1.06); }
        .mosaic-card:hover .mosaic-overlay { opacity: 1; }
      `}</style>
    </div>
  );
}
