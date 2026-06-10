"use client";

import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="text-lg font-heading font-semibold text-primary">
              Rajesh Kumar Shah
            </p>
            <p className="mt-1 text-sm text-secondary">
              Civil Engineer | Interior Designer | Project Manager
            </p>
            <div className="mt-4 flex justify-center md:justify-start">
              <SocialLinks />
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Quick Links
            </p>
            <nav className="mt-4 flex flex-col space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-secondary hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact teaser */}
          <div className="text-center md:text-right">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Get in Touch
            </p>
            <p className="mt-4 text-sm text-secondary">
              Finland
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
            >
              Contact Me &rarr;
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-gray-100 pt-8 text-center">
          <p className="text-sm text-secondary">
            &copy; {new Date().getFullYear()} Rajesh Kumar Shah. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
