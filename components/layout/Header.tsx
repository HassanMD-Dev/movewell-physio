
"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X, Activity } from "lucide-react";

const navLinks = [
  { label: "Conditions", href: "#conditions" },
  { label: "Assessment", href: "#assessment" },
  { label: "Our Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideStickyCTA, setHideStickyCTA] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const bookingSection = document.querySelector("#booking");
    const footer = document.querySelector("footer");

    const observedElements = [bookingSection, footer].filter(
      (element): element is Element => element !== null
    );

    if (observedElements.length === 0) return;

    const visibleElements = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleElements.add(entry.target);
          } else {
            visibleElements.delete(entry.target);
          }
        });

        setHideStickyCTA(visibleElements.size > 0);
      },
      {
        threshold: 0.05,
      }
    );

    observedElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.paddingBottom = "88px";

    return () => {
      document.body.style.paddingBottom = "";
    };
  }, []);

  return (
    <>
      {/* FLOATING HEADER */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <div
          className={`relative mx-auto max-w-6xl rounded-full border border-[#173D39]/10 bg-white/95 backdrop-blur-xl transition-all duration-300 ${
            isScrolled
              ? "shadow-[0_10px_35px_rgba(23,61,57,0.12)]"
              : "shadow-[0_5px_25px_rgba(23,61,57,0.07)]"
          }`}
        >
          <div
            className={`flex items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
              isScrolled ? "h-[64px] lg:h-[68px]" : "h-[72px] lg:h-[78px]"
            }`}
          >
            {/* BRAND */}
            <a
              href="#home"
              onClick={closeMenu}
              aria-label="MoveWell homepage"
              className="group flex shrink-0 items-center gap-2.5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E4F4A] text-[#B7E26B] transition-transform duration-300 group-hover:rotate-[-6deg]">
                <Activity size={22} strokeWidth={2.3} />
              </span>

              <span className="font-[var(--font-manrope)] text-[23px] font-extrabold tracking-[-1.5px] text-[#173D39] sm:text-[25px]">
                move<span className="text-[#0E4F4A]">well</span>
                <span className="text-[#B7E26B]">.</span>
              </span>
            </a>

            {/* DESKTOP NAVIGATION */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-7 lg:flex xl:gap-9"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative py-2 text-[13px] font-semibold text-[#52645D] transition-colors duration-200 hover:text-[#0E4F4A] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#B7E26B] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* DESKTOP CTA */}
            <a
              href="#booking"
              className="hidden shrink-0 items-center gap-2 rounded-full bg-[#B7E26B] px-5 py-3 text-[13px] font-bold text-[#173D39] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C8ED86] hover:shadow-md lg:inline-flex"
            >
              Book Assessment
              <ArrowUpRight size={17} />
            </a>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#173D39]/15 text-[#0E4F4A] transition-colors hover:bg-[#0E4F4A] hover:text-white lg:hidden"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* MOBILE DROPDOWN */}
          {isOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="absolute left-0 right-0 top-[calc(100%+10px)] rounded-3xl border border-[#173D39]/10 bg-white p-5 shadow-[0_15px_40px_rgba(23,61,57,0.14)] lg:hidden"
            >
              <div className="flex flex-col">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={closeMenu}
                    className="border-b border-[#173D39]/10 py-4 text-sm font-semibold text-[#173D39] transition-colors hover:text-[#0E4F4A]"
                  >
                    {link.label}
                  </a>
                ))}

                <a
                  href="#booking"
                  onClick={closeMenu}
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#B7E26B] px-6 py-4 text-sm font-bold text-[#173D39] transition-colors hover:bg-[#C8ED86]"
                >
                  Book Assessment
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* MOBILE STICKY BOOKING CTA */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#173D39]/10 bg-[#F7F5EF]/95 p-3 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          hideStickyCTA
            ? "translate-y-full opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        }`}
      >
        <a
          href="#booking"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B7E26B] px-6 py-4 text-sm font-bold text-[#173D39] shadow-sm transition-colors hover:bg-[#C8ED86]"
        >
          Book Assessment
          <ArrowUpRight size={18} />
        </a>
      </div>
    </>
  );
}
