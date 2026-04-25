export default function OfficePage() {
  return (
    <div style={{ backgroundColor: "var(--cream)", minHeight: "100vh" }}>
      {/* Hero — dark */}
      <div
        style={{
          paddingTop: "120px",
          paddingBottom: "60px",
          paddingLeft: "40px",
          paddingRight: "40px",
          backgroundColor: "var(--espresso)",
        }}
      >
        <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "16px" }}>
          Studio
        </p>
        <h1
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(56px, 8vw, 100px)",
            fontWeight: 300,
            lineHeight: 0.9,
            color: "var(--cream)",
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          Office
        </h1>
      </div>

      {/* Content */}
      <div style={{ padding: "80px 40px", maxWidth: "1000px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }}>
          {/* About */}
          <section>
            <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--warm-brown)", marginBottom: "24px" }}>
              About
            </p>
            <p
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "22px",
                fontWeight: 400,
                lineHeight: 1.6,
                color: "var(--espresso)",
                margin: "0 0 20px",
              }}
            >
              ArkiSouth is an architecture and design practice whose work is
              characterised by an exploration of light, volume, structure, and
              landscape.
            </p>
            <p style={{ fontSize: "13px", lineHeight: 1.9, color: "var(--text-muted)" }}>
              Since establishing the practice, the studio has worked across a
              wide range of scales and typologies — from private residences and
              cultural institutions to commercial interiors and product design.
              Every project is approached with the same rigour: to distil
              architecture to its essential elements.
            </p>
          </section>

          {/* Contact */}
          <section>
            <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--warm-brown)", marginBottom: "24px" }}>
              Contact
            </p>
            <div style={{ marginBottom: "32px" }}>
              <p style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "16px", color: "var(--espresso)", margin: "0 0 4px" }}>
                123 Studio Street
              </p>
              <p style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "16px", color: "var(--espresso)", margin: "0 0 4px" }}>
                Makati City, Philippines
              </p>
              <p style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "16px", color: "var(--espresso)", margin: "0 0 16px" }}>
                1226
              </p>
              <a
                href="tel:+63000000000"
                style={{ display: "block", fontSize: "13px", color: "var(--text-muted)", textDecoration: "none", marginBottom: "6px" }}
              >
                +63 (0) 000 000 0000
              </a>
              <a
                href="mailto:hello@arkisouth.com"
                style={{ display: "block", fontSize: "13px", color: "var(--text-muted)", textDecoration: "none", borderBottom: "1px solid var(--border)", paddingBottom: "2px", width: "fit-content" }}
              >
                hello@arkisouth.com
              </a>
            </div>

            <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--warm-brown)", marginBottom: "16px" }}>
              Press
            </p>
            <a
              href="mailto:press@arkisouth.com"
              style={{ fontSize: "13px", color: "var(--text-muted)", textDecoration: "none", borderBottom: "1px solid var(--border)", paddingBottom: "2px" }}
            >
              press@arkisouth.com
            </a>
          </section>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", backgroundColor: "var(--border)", margin: "80px 0" }} />

        {/* Publications */}
        <section>
          <p style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--warm-brown)", marginBottom: "40px" }}>
            Publications
          </p>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {[
              { title: "Anatomy of Minimum", year: "2019", publisher: "Phaidon" },
              { title: "A Visual Inventory", year: "2012", publisher: "Phaidon" },
              { title: "Plain Space", year: "2010", publisher: "Phaidon" },
              { title: "Works", year: "2000", publisher: "Phaidon" },
              { title: "Minimum", year: "1996", publisher: "Phaidon" },
            ].map((pub) => (
              <li
                key={pub.title}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  borderBottom: "1px solid var(--border)",
                  padding: "20px 0",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: "22px",
                    fontWeight: 400,
                    color: "var(--espresso)",
                  }}
                >
                  {pub.title}
                </span>
                <span style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)" }}>
                  {pub.publisher}, {pub.year}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
