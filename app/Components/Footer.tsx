"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#F8F5F0] border-t border-[#333] py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Image src="/attar-logo.png" alt="Attarnation Logo" width={50} height={50} />
            <h2 className="text-xl font-serif font-bold tracking-tight">Attarnation</h2>
          </div>
          <p className="text-gray-400 text-sm">
            Minimalist luxury attars crafted for your senses.  
            Where scent meets elegance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-[#FFC66B] font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/" className="hover:text-[#FFC66B] transition">Home</Link></li>
            <li><Link href="/shop" className="hover:text-[#FFC66B] transition">Shop</Link></li>
            <li><Link href="/about" className="hover:text-[#FFC66B] transition">About</Link></li>
            <li><Link href="/stories" className="hover:text-[#FFC66B] transition">Stories</Link></li>
            <li><Link href="/contact" className="hover:text-[#FFC66B] transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-[#FFC66B] font-semibold mb-4">Contact</h3>
          <p className="text-gray-400 text-sm">
            Email: <a href="mailto:support@attarnation.com" className="hover:text-[#FFC66B]">support@attarnation.com</a>
            <br />
            Phone: <a href="tel:+1234567890" className="hover:text-[#FFC66B]">+1 234 567 890</a>
          </p>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-[#FFC66B] font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-[#FFC66B]"><Instagram size={20} /></Link>
            <Link href="#" className="hover:text-[#FFC66B]"><Facebook size={20} /></Link>
            <Link href="#" className="hover:text-[#FFC66B]"><Twitter size={20} /></Link>
          </div>
        </div>

      </div>

      <div className="text-center text-gray-500 text-xs mt-10">
        © {new Date().getFullYear()} Attarnation. All rights reserved.
      </div>
    </footer>
  );
}
