"use client";

import { useState } from "react";
import { navLinks } from "@/data/plants";

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 8h12l-1 12H7L6 8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 8a3 3 0 1 1 6 0" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 8l7 7 7-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {open ? (
        <path
          d="M5 5l14 14M19 5L5 19"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path d="M4 7h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4 14h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="relative z-50">
      <nav
        className="mx-auto flex max-w-container items-center justify-between px-5 py-6 sm:px-8 lg:px-12"
        aria-label="Primary"
      >
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold text-cream sm:text-xl">
          <span aria-hidden="true" className="text-2xl">
            🌱
          </span>
          FloraVision.
        </a>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`flex items-center gap-1 text-cream/90 transition-colors hover:text-leaf-light ${
                  link.script ? "font-script text-xl" : "font-body text-base"
                }`}
              >
                {link.label}
                {link.dropdown && <ChevronDown />}
              </a>
            </li>
          ))}
        </ul>

        {/* Right icons */}
        <div className="flex items-center gap-4 text-cream sm:gap-5">
          <button
            type="button"
            aria-label="Search"
            className="rounded-full p-1 transition-colors hover:text-leaf-light"
          >
            <SearchIcon />
          </button>
          <button
            type="button"
            aria-label="View cart"
            className="rounded-full p-1 transition-colors hover:text-leaf-light"
          >
            <BagIcon />
          </button>
          <button
            type="button"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen((v) => !v)}
            className="rounded-full p-1 transition-colors hover:text-leaf-light"
          >
            <MenuIcon open={drawerOpen} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <button
          aria-label="Close menu overlay"
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-black/60"
        />
        <div
          className={`absolute right-0 top-0 h-full w-72 max-w-[80%] bg-forest-800 px-8 py-8 shadow-card transition-transform duration-300 ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-10 flex items-center justify-between">
            <span className="font-display text-lg font-bold text-cream">FloraVision.</span>
            <button
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="text-cream"
            >
              <MenuIcon open={true} />
            </button>
          </div>
          <ul className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-1 text-lg text-cream/90 hover:text-leaf-light"
                >
                  {link.label}
                  {link.dropdown && <ChevronDown />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
