import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/clear-cut-caulk-logo.png" alt="Clear Cut Caulk" className="h-14 w-auto object-contain" />
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Melbourne's caulking specialists. Clean lines, quality work, built to last.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {["External Aprons", "Internal Wet Areas", "Brick Expansion Joints", "Concrete Control Joints"].map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-white/50 hover:text-primary text-sm transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home", path: "/" },
                { label: "Our Services", path: "/services" },
                { label: "Gallery", path: "/gallery" },
                { label: "Get a Quote", path: "/contact" },
              ].map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className="text-white/50 hover:text-primary text-sm transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:0400000000" className="flex items-center gap-3 text-white/50 hover:text-primary text-sm transition-colors">
                  <Phone className="w-4 h-4 shrink-0" /> 0400 000 000
                </a>
              </li>
              <li>
                <a href="mailto:info@clearcutcaulk.com.au" className="flex items-center gap-3 text-white/50 hover:text-primary text-sm transition-colors">
                  <Mail className="w-4 h-4 shrink-0" /> info@clearcutcaulk.com.au
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 text-white/50 text-sm">
                  <MapPin className="w-4 h-4 shrink-0" /> Greater Melbourne, VIC
                </div>
              </li>
              <li>
                <a href="https://www.instagram.com/clear_cut_caulk_/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/50 hover:text-primary text-sm transition-colors">
                  <Instagram className="w-4 h-4 shrink-0" /> @clear_cut_caulk_
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 text-center">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Clear Cut Caulk. All rights reserved. Melbourne, Australia.
          </p>
        </div>
      </div>
    </footer>
  );
}
