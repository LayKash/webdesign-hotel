"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { content } from "@/lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [pathname]);

  const isHome = pathname === "/";
  const showSolid = scrolled || !isHome;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showSolid ? "bg-white shadow-luxury" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className={`text-xl font-serif font-semibold italic ${showSolid ? "text-neutral-900" : "text-white"}`}>
            {content.business.name}
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {content.navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.children && setDropdown(link.label)}
              onMouseLeave={() => setDropdown(null)}
            >
              <Link
                href={link.href}
                className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors ${
                  showSolid ? "text-neutral-700 hover:text-primary-700" : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
                {link.children && <ChevronDown className="w-3.5 h-3.5" />}
              </Link>

              {link.children && dropdown === link.label && (
                <div className="absolute top-full left-0 pt-2">
                  <div className="bg-white rounded-sm shadow-luxury-lg py-2 min-w-[220px]">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-5 py-3 hover:bg-secondary-50 transition-colors"
                      >
                        <span className="text-sm font-medium text-neutral-800">{child.label}</span>
                        {child.sub && (
                          <span className="block text-xs text-neutral-500 mt-0.5">{child.sub}</span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {showSolid && (
            <a href={`tel:${content.business.phone}`} className="flex items-center gap-2 text-sm text-neutral-600">
              <Phone className="w-4 h-4" /> {content.business.phone}
            </a>
          )}
          <Link
            href="/contact"
            className="px-6 py-2.5 bg-primary-700 text-white text-sm font-medium tracking-wider uppercase hover:bg-primary-800 transition-colors"
          >
            Book Now
          </Link>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className={`w-6 h-6 ${showSolid ? "text-neutral-900" : "text-white"}`} />
          ) : (
            <Menu className={`w-6 h-6 ${showSolid ? "text-neutral-900" : "text-white"}`} />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-100 shadow-luxury-lg">
          <div className="px-6 py-4 space-y-1">
            {content.navLinks.map((link) => (
              <div key={link.label}>
                <div className="flex items-center justify-between">
                  <Link
                    href={link.href}
                    className="block py-3 text-sm font-medium text-neutral-800"
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <button
                      onClick={() =>
                        setMobileExpanded(mobileExpanded === link.label ? null : link.label)
                      }
                      className="p-2"
                    >
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-400 transition-transform ${
                          mobileExpanded === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {link.children && mobileExpanded === link.label && (
                  <div className="pl-4 pb-2 space-y-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block py-2 text-sm text-neutral-600"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="block w-full text-center py-3 mt-4 bg-primary-700 text-white text-sm font-medium tracking-wider uppercase"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
