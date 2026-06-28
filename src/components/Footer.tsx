"use client";

import { useState } from "react";
import { footerLinks, socialLinks } from "@/data/plants";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer id="contact" className="mx-auto max-w-container px-5 pb-14 pt-10 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand */}
        <div>
          <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold text-cream">
            <span aria-hidden="true" className="text-2xl">
              🌱
            </span>
            FloraVision.
          </a>
          <p className="mt-4 max-w-xs text-sm text-sand">
            &quot;From lush indoor greens to vibrant outdoor blooms, our plants are crafted to
            thrive and elevate your living environment.&quot;
          </p>
          <div className="mt-6 flex gap-6">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="font-display text-sm font-bold text-cream transition-colors hover:text-leaf-light"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-base font-bold text-cream">Quick Link&apos;s</h4>
          <ul className="mt-5 flex flex-col gap-3">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-cream/90 underline decoration-cream/40 underline-offset-4 transition-colors hover:text-leaf-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-display text-base font-bold text-cream">For Every Update.</h4>
          <form onSubmit={handleSubmit} className="mt-5 flex max-w-sm overflow-hidden rounded-full border border-cream/70">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              className="w-full bg-transparent px-5 py-3 text-sm text-cream placeholder:text-sand focus:outline-none"
            />
            <button
              type="submit"
              className="whitespace-nowrap bg-cream px-5 text-sm font-bold tracking-wide text-forest-950 transition-colors hover:bg-leaf-light"
            >
              SUBSCRIBE
            </button>
          </form>
          <p className="mt-3 min-h-[1.25rem] text-sm text-leaf-light" role="status">
            {submitted ? "Thanks — you're subscribed!" : ""}
          </p>
        </div>
      </div>

      <div className="mt-14 border-t border-cream/10 pt-6 text-center text-sm text-sand">
        FloraVision © all right reserve
      </div>
    </footer>
  );
}
