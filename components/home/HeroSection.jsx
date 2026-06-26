"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CloudRain, Shield, Sparkles, MapPin } from "lucide-react";

const badges = [
{ icon: CloudRain, label: "Weather Resistant" },
{ icon: Shield, label: "Premium Materials" },
{ icon: Sparkles, label: "Clean Work" },
{ icon: MapPin, label: "Local Melbourne" }];


export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-background to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/8 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-primary text-sm font-semibold uppercase tracking-[0.2em] mb-6">
              
              Melbourne's Caulking Specialists
            </motion.div>

            <h1 className="font-heading font-black text-white leading-[1.05] mb-3 uppercase tracking-tight text-5xl md:text-5xl lg:text-5xl">CLEAN LINES.
QUALITY WORK.


            </h1>
            <div className="mb-8 inline-block">
              <p style={{ fontFamily: "'Dancing Script', cursive" }} className="text-primary font-bold text-4xl md:text-4xl lg:text-4xl">
                Built to Last.
              </p>
              <div className="h-0.5 bg-primary rounded-full mt-1 w-full" />
            </div>
            <p className="text-white/50 text-lg leading-relaxed max-w-lg mb-10">
              Professional caulking solutions that enhance, protect and seal your property with a clean, long-lasting finish.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-black px-8 py-4 rounded-lg font-semibold text-base transition-all duration-300 hover:gap-3">
                
                Get a Free Quote <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 text-white px-8 py-4 rounded-lg font-medium text-base transition-all duration-300 hover:bg-white/5">
                
                View Our Work
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              {badges.map((badge) =>
              <div key={badge.label} className="flex items-center gap-2 text-white/40 text-sm">
                  <badge.icon className="w-4 h-4 text-primary/60" />
                  {badge.label}
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden lg:block">
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                    <img
                      src="https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/e0ae41aec_generated_80098609.png"
                      alt="Professional external caulking on Melbourne home"
                      className="w-full h-full object-cover" />
                    
                  </div>
                  <div className="bg-card border border-white/5 rounded-2xl p-5">
                    <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">External Sealing</p>
                    <p className="text-white/40 text-sm">Weather-tight protection</p>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-card border border-white/5 rounded-2xl p-5">
                    <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">Precision Work</p>
                    <p className="text-white/40 text-sm">Every line, perfected</p>
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                    <img
                      src="https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/467351590_generated_5a520160.png"
                      alt="Luxury bathroom professional sealing"
                      className="w-full h-full object-cover" />
                    
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}