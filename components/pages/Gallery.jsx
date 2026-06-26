"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CTABanner from "@/components/shared/CTABanner";

const categories = ["All", "External", "Internal", "Brick", "Concrete", "Wet Areas"];

const galleryItems = [
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/66c1b5216_generated_6bccb207.png", label: "External Apron", category: "External" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/238973bdc_generated_320ccdc6.png", label: "Shower Sealing", category: "Internal" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/cbc577b4a_generated_208bc4e3.png", label: "Brick Joints", category: "Brick" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/bfea0684a_generated_4271aa0a.png", label: "Control Joints", category: "Concrete" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/467351590_generated_5a520160.png", label: "Bathroom Sealing", category: "Wet Areas" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/e0ae41aec_generated_80098609.png", label: "Residential Exterior", category: "External" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/ba71490f1_generated_277ab94f.png", label: "Window Frames", category: "External" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/56b2a93e8_generated_f181b6ee.png", label: "Kitchen Splashback", category: "Wet Areas" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/95d983165_generated_acb5d54a.png", label: "Precision Bead", category: "Internal" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/836b8aa1e_generated_f9dd2d84.png", label: "Door Frames", category: "External" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/1772f4334_generated_d5a8c969.png", label: "Driveway Joints", category: "Concrete" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/efd6d716b_generated_8d68f8f6.png", label: "Laundry Sealing", category: "Wet Areas" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/69b75b8af_generated_41e71694.png", label: "Floor Seal Detail", category: "Internal" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/b2a32c9f7_generated_bd37b8c2.png", label: "Tool Detail", category: "External" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/962bc95b0_generated_af48f9e4.png", label: "Brick Facade", category: "Brick" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/eb0be1776_generated_1a4e423f.png", label: "Commercial Build", category: "External" },
];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? galleryItems : galleryItems.filter(i => i.category === active);

  return (
    <>
      <section className="pt-32 pb-8 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-[0.2em] mb-4 block">Portfolio</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">Our Work</h1>
            <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
              Browse our latest projects. Every job showcases the clean lines, precision, and lasting quality we're known for.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-8 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                  active === cat
                    ? "bg-primary text-black"
                    : "bg-card text-white/50 hover:text-white border border-white/5 hover:border-white/15"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.div
                  key={item.label}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative aspect-square rounded-2xl overflow-hidden"
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-white text-sm font-medium">{item.label}</p>
                    <p className="text-white/50 text-xs">{item.category}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}