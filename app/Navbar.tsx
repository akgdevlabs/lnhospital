"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Departments", href: "/departments" },
  { name: "Doctors", href: "/doctors" },
  { name: "Services", href: "/services" },
  { name: "News", href: "/news" },   // 👈 naya tab
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        
        {/* Logo (Fixed width to prevent wrapping) */}
        <Link href="/" className="flex items-center gap-2 z-50">
          <span className="text-xl md:text-2xl font-bold text-blue-900 whitespace-nowrap">
            LN Hospital
          </span>
        </Link>

        {/* Desktop Menu (Reduced gaps) */}
        <nav className="hidden lg:flex gap-4 xl:gap-6 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-sm font-semibold text-slate-600 hover:text-blue-900 transition-colors whitespace-nowrap"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4">
          <div className="flex items-center gap-2 text-primary font-bold whitespace-nowrap text-sm xl:text-base">
            <Phone className="h-4 w-4" />
            <span>+91 98765 43210</span>
          </div>
          <Link href="/appointment">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full whitespace-nowrap px-4 xl:px-6">
              Book Appointment
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden z-50 p-2 text-slate-600" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-white border-b shadow-lg py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-base font-semibold text-slate-600 hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px bg-slate-200 my-2"></div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-primary font-bold">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </div>
            <Link href="/appointment" onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}