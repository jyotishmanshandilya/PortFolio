"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "~/home" },
  { href: "/projects", label: "~/projects" },
  { href: "/terminal", label: "~/terminal" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-14 bg-surface-dim/90 backdrop-blur-md border-b border-outline-variant/30">
      <div className="font-mono text-sm font-bold text-primary tracking-tight">
        Jyotishman Shandilya
      </div>

      <nav className="hidden md:flex h-full items-center">
        {navLinks.map(({ href, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`font-mono text-sm h-full flex items-center px-4 rounded-md transition-colors duration-150 hover:text-primary hover:bg-surface-variant ${
                isActive
                  ? "text-primary font-bold border-b-2 border-primary"
                  : "text-on-surface-variant"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-primary status-glow status-pulse" />
        <span className="font-mono text-[11px] tracking-widest text-primary uppercase">
          SYS_ONLINE
        </span>
      </div>
    </header>
  );
}
