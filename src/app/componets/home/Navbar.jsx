"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false); // Close mobile menu on route change
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Who We Are", href: "#whoweare" },
    { name: "What We Do", href: "#WhatWeDo" },
    { name: "Google Business", href: "#GBPE" },
    { name: "Website Enablement", href: "#Website" },
    { name: "Scalability", href: "#Scalability" },
    { name: "Compliance", href: "#Compliance" },
    { name: "Engagement", href: "#Engagement" },
    { name: "Why PGC", href: "#Whypgc" },
  ];

  const handleScroll = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false); // close mobile menu
  };

  return (
    <header className="sticky top-0 z-50 bg-[#e4e8da] border-b shadow-sm border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="text-[17px] font-semibold text-gray-900 tracking-tight"
            title="Perfect Global Consultancy Portfolio"
          >
            <img
              src="/logO7.webp" // replace with your logo path
              alt="PGC Logo"
              className="h-8 w-auto inline-block mr-2"
            />
        
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) =>
              link.href.startsWith("#") ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="text-sm   text-gray-900 hover:text-teal-600 hover:underline transition"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition ${
                    pathname === link.href ? "text-black" : "text-gray-600 hover:text-black"
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-800"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-200 ease-out ${
          open ? "max-h-[calc(100vh-4rem)] border-t border-gray-200" : "max-h-0"
        }`}
      >
        <nav className="px-4 py-4 space-y-2 bg-[#e4e8da] overflow-y-auto max-h-[calc(100vh-4rem)]">
          {navLinks.map((link) =>
            link.href.startsWith("#") ? (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="block text-sm font-medium text-gray-700 hover:text-black py-2"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`block text-sm font-medium py-2 ${
                  pathname === link.href ? "text-black" : "text-gray-700 hover:text-black"
                }`}
              >
                {link.name}
              </Link>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
