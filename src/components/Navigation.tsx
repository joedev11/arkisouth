"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/architecture", label: "Architecture" },
  { href: "/design", label: "Design" },
  { href: "/journal", label: "Journal" },
  { href: "/office", label: "Office" },
];

export default function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const linkColor = isHome ? "#ffffff" : "#1C1208";
  const bg = isHome ? "transparent" : "#F4EFE8";

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: bg,
        borderBottom: isHome ? "none" : "1px solid #DDD5C8",
      }}
    >
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 40px",
        }}
      >
        <Link
          href="/"
          style={{
            fontSize: "13px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: linkColor,
            textDecoration: "none",
            fontFamily: "var(--font-cormorant), serif",
            fontWeight: 500,
          }}
        >
          ArkiSouth
        </Link>
        <ul
          style={{
            display: "flex",
            alignItems: "center",
            gap: "36px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: linkColor,
                  textDecoration: "none",
                  opacity: pathname.startsWith(link.href) ? 1 : 0.55,
                  transition: "opacity 0.2s",
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
