"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Building2 } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/#services" },
    { name: "Contact", href: "/contact" },
  ];

  const bgColor = isScrolled ? "bg-white shadow-md text-brand-blue" : "bg-transparent text-white";
  // Always dark text if not on home page
  const navClasses = pathname === "/" ? bgColor : "bg-brand-blue text-white shadow-md";

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navClasses}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Building2 className={`w-8 h-8 ${pathname === '/' && !isScrolled ? 'text-brand-gold' : 'text-brand-gold'}`} />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-tight">Spyder Realty</span>
                <span className="text-[10px] tracking-wider uppercase opacity-80">by SpyderCabs</span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-sans text-sm font-medium hover:text-brand-gold transition-colors pb-1 border-b-2 border-transparent hover:border-brand-gold ${pathname === link.href ? 'border-brand-gold text-brand-gold' : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-brand-gold text-white px-6 py-2 rounded-sm font-medium hover:bg-brand-gold-hover transition-colors"
            >
              Consult Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
              aria-expanded={isOpen}
              aria-label="Toggle navigation"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white text-brand-blue shadow-lg absolute w-full left-0 top-20">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-4 text-base font-medium border-b border-gray-100 hover:text-brand-gold"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                href="/contact"
                className="block text-center w-full bg-brand-blue text-white px-6 py-3 rounded-sm font-medium hover:bg-brand-blue-light transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Consult Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
