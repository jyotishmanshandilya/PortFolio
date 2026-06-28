"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "~/home" },
  { href: "/projects", label: "~/projects" },
  { href: "/blog", label: "~/blog" },
  { href: "/terminal", label: "~/terminal" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-14 bg-black/50 backdrop-blur-2xl border-b border-white/8">
        <Link
          href="/"
          className="font-mono text-sm font-bold text-primary tracking-tight hover:text-primary-dim transition-colors"
        >
          Jyotishman Shandilya
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex h-full items-center gap-1">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`font-mono text-sm px-4 h-full flex items-center transition-colors duration-150 ${
                  isActive ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary status-glow status-pulse" />
            <span className="font-mono text-[11px] tracking-widest text-primary uppercase">
              SYS_ONLINE
            </span>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-on-surface-variant hover:text-primary transition-colors"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {open && (
        <div className="fixed inset-0 top-14 z-40 bg-black/70 backdrop-blur-2xl flex flex-col md:hidden">
          <nav className="flex flex-col px-6 pt-8 gap-1">
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`font-mono text-2xl py-4 border-b border-outline-variant/20 transition-colors duration-150 ${
                    isActive ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="px-6 pt-8 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary status-glow status-pulse" />
            <span className="font-mono text-[11px] tracking-widest text-primary uppercase">
              SYS_ONLINE
            </span>
          </div>
        </div>
      )}
    </>
  );
}
