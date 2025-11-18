"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [{name:"Home", link:"/"}, {name:"Shop", link:"attar"}, {name:"About", link:"About"}];

  return (
    <nav className="bg-[#1A1A1A] text-[#F8F5F0] px-6 md:px-12 py-6 flex justify-between items-center relative">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3">
        <Image src="/images/logo.png" alt="Attarnation Logo" width={80} height={100} />
        {/* <span className="text-xl font-serif font-bold tracking-tight">Attarnation</span> */}
      </Link>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-10 items-center">
        {navLinks.map((link, i) => (
          <li key={i}>
            <Link href={`/${link.link.toLowerCase()}`} className="hover:text-[#FFC66B] transition">
              {link.name}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/attar" className="px-4 py-2 bg-[#FFC66B] text-[#1A1A1A] font-semibold rounded hover:bg-opacity-80 transition">
            Shop Now
          </Link>
        </li>
      </ul>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <button onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {open && (
          <div className="absolute top-full left-0 w-full bg-[#1A1A1A] flex flex-col items-center gap-6 py-6">
            {navLinks.map((link, i) => (
              <Link key={i} href={`/${link.name.toLowerCase()}`} className="text-lg hover:text-[#FFC66B] transition">
                {link.name}
              </Link>
            ))}
            <Link href="/shop" className="px-6 py-2 bg-[#FFC66B] text-[#1A1A1A] font-semibold rounded hover:bg-opacity-80 transition">
              Shop Now
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
