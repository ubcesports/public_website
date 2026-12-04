"use client";

import Link from "next/link";
import HeaderLogo from "./HeaderLogo";
import GradientButton from "../GradientButton";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import cx from "classnames";

const navItems = [
  { label: "lounge", href: "/lounge" },
  { label: "events", href: "/events" },
  { label: "execs", href: "/execs" },
  { label: "comp teams", href: "/teams" },
] as const;

const navLinkClasses =
  "rounded-sm text-xl transition-[color,filter] duration-200 " +
  "hover:text-teal hover:drop-shadow-[0_0_4px_var(--accent-blue)] " +
  "focus-visible:text-teal " +
  "focus-visible:drop-shadow-[0_0_4px_var(--accent-blue)] " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 " +
  "focus-visible:outline-teal";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 24);

    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });

    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  const isSolid = isMenuOpen || isScrolled;

  return (
    <header
      className="fixed top-0 left-0 z-50 w-full"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) setIsMenuOpen(false);
      }}
    >
      {/* Fading gradient shown at the top of the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--bg-dark-blue)_0%,var(--bg-dark-blue)_35%,color-mix(in_srgb,var(--bg-dark-blue)_95%,transparent)_50%,color-mix(in_srgb,var(--bg-dark-blue)_85%,transparent)_62%,color-mix(in_srgb,var(--bg-dark-blue)_70%,transparent)_72%,color-mix(in_srgb,var(--bg-dark-blue)_50%,transparent)_82%,color-mix(in_srgb,var(--bg-dark-blue)_30%,transparent)_90%,color-mix(in_srgb,var(--bg-dark-blue)_12%,transparent)_96%,transparent_100%)]"
      />
      {/* Same colour, solid, once the user scrolls (or the mobile menu is open) */}
      <div
        aria-hidden
        className={cx(
          "pointer-events-none absolute inset-0 bg-bg-dark-blue transition-opacity duration-300",
          "border-b border-white/10 shadow-[0_6px_20px_rgba(0,0,0,0.55)]",
          isSolid ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="relative z-10 flex w-full items-center px-5 py-4">
        {/* Logo */}
        <HeaderLogo />

        {/* Desktop navigation */}
        <nav className="hidden lg:flex flex-row h-full ml-auto">
          <ul className="flex flex-row items-center justify-center gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={navLinkClasses}>
                  {item.label}
                </Link>
              </li>
            ))}

            <li>
              <GradientButton href="https://app.ubcesports.ca/login">join us</GradientButton>
            </li>
          </ul>
        </nav>

        {/* Mobile navigation */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          className="
            ml-auto rounded-sm text-white
            transition-colors hover:text-teal
            focus-visible:outline-2 focus-visible:outline-offset-4
            focus-visible:outline-teal
            lg:hidden
          "
        >
          {isMenuOpen ? (
            <X className="size-8" strokeWidth={3} />
          ) : (
            <Menu className="size-8" strokeWidth={3} />
          )}
        </button>

        {isMenuOpen && (
          <nav
            className="
              absolute left-0 top-full
              flex min-h-[calc(100dvh-var(--header-height))] w-full
              flex-col items-center
              bg-bg-dark-blue
              lg:hidden
            "
          >
            <div className="h-1 w-full shrink-0 bg-bg-gray" />

            <ul className="flex flex-col items-center gap-4 pt-5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={`${navLinkClasses} text-2xl`}>
                    {item.label}
                  </Link>
                </li>
              ))}

              <li className="mt-3">
                <GradientButton href="https://app.ubcesports.ca/login">join us</GradientButton>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
