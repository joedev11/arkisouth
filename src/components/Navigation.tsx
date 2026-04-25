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

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ backgroundColor: isHome ? "transparent" : "#ffffff" }}
    >
      <nav
        className="flex items-center justify-between"
        style={{ padding: "20px 40px" }}
      >
        <Link
          href="/"
          style={{
            fontSize: "11px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: isHome ? "#ffffff" : "#1a1a1a",
            textDecoration: "none",
            opacity: 1,
            transition: "opacity 0.2s",
          }}
        >
          ArkiSouth
        </Link>
        <ul
          style={{
            display: "flex",
            alignItems: "center",
            gap: "40px",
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
                  fontSize: "11px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: isHome ? "#ffffff" : "#1a1a1a",
                  textDecoration: "none",
                  opacity: pathname.startsWith(link.href) ? 1 : 0.5,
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
