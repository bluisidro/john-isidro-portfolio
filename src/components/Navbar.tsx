"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "./Container";
import { profile } from "@/data/portfolio";
import { primaryButton } from "./buttonStyles";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Highlights" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-shadow duration-300 ${
        scrolled ? "border-neutral-200 shadow-[0_1px_0_rgba(0,0,0,0.02)]" : "border-transparent"
      }`}
    >
      <div
        aria-hidden
        className={`animate-fade-in-up absolute inset-0 -z-10 backdrop-blur-md transition-colors duration-300 ${
          scrolled ? "bg-white/90" : "bg-white/70"
        }`}
      />
      <Container>
        <nav className="animate-fade-in-up flex h-16 items-center justify-between">
          <Link
            href="#top"
            className="shrink-0 text-sm font-semibold tracking-tight whitespace-nowrap text-neutral-900"
          >
            {profile.name.split(" ")[0]}
            <span className="hidden sm:inline">
              {" "}
              {profile.name.split(" ").slice(1).join(" ")}
            </span>
          </Link>
          <ul className="flex min-w-0 items-center pl-4 sm:hidden">
            <li className="shrink-0">
              <a
                href="#contact"
                className="text-sm text-neutral-500 transition-colors duration-200 hover:text-neutral-900"
              >
                Let&apos;s talk
              </a>
            </li>
          </ul>
          <ul className="hidden min-w-0 items-center gap-7 overflow-x-auto overflow-y-hidden pl-4 sm:flex">
            {links.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href} className="shrink-0">
                  <a
                    href={link.href}
                    className={`border-b-2 pb-[3px] text-sm transition-colors duration-200 ${
                      isActive
                        ? "border-accent text-neutral-900"
                        : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-900"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={`mailto:${profile.email}`}
            className={`hidden shrink-0 sm:inline-block ${primaryButton} px-4 py-1.5`}
          >
            Say hello
          </a>
        </nav>
      </Container>
    </header>
  );
}
