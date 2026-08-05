"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, ShoppingBag, User, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Collections", href: "/collections" },
  { name: "Best Sellers", href: "/bestsellers" },
  { name: "Oud & Attar", href: "/oud-attar" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Scroll handler for height reduction
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200 transition-all duration-300 ease-in-out ${
        isScrolled ? "h-12 shadow-sm" : "h-20"
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link
          href="/"
          className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-neutral-900 uppercase hover:text-amber-600 transition-colors"
        >
          Al Maghribi
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-xs uppercase tracking-wider font-medium transition-colors hover:text-amber-600 py-1 ${
                  isActive ? "text-amber-600" : "text-neutral-700"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-600 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons (Wishlist, Cart, Login) */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="text-neutral-700 hover:text-amber-600 transition-colors p-1"
          >
            <Heart className="w-5 h-5" />
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="relative text-neutral-700 hover:text-amber-600 transition-colors p-1"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </Link>

          <Link
            href="/login"
            className="hidden sm:flex items-center space-x-2 border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white px-4 py-1.5 rounded-full text-xs uppercase tracking-wider font-medium transition-all"
          >
            <User className="w-4 h-4" />
            <span>Login</span>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-neutral-900 p-1 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-neutral-200 px-6 py-6 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm uppercase tracking-wider font-medium ${
                  pathname === link.href ? "text-amber-600" : "text-neutral-700"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 text-neutral-900 text-sm font-medium"
            >
              <User className="w-4 h-4" />
              <span>Login / Account</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}