"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const images = [
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/66c1b5216_generated_6bccb207.png", label: "External Aprons" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/238973bdc_generated_320ccdc6.png", label: "Internal Wet Areas" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/cbc577b4a_generated_208bc4e3.png", label: "Brick Expansion Joints" },
  { src: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/bfea0684a_generated_4271aa0a.png", label: "Concrete Control Joints" },
];

export default function PortfolioPreview() {
  return (
    <section className="py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Our Portfolio"
          title="Work You Can Trust"
          description="Browse through our latest projects and see the quality of work we deliver on every job."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={img.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative aspect-square rounded-2xl overflow-hidden"
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-white text-sm font-medium">{img.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-all duration-300 hover:gap-3"
          >
            View Full Gallery <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}