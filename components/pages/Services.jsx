"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import CTABanner from "@/components/shared/CTABanner";

const services = [
  {
    tag: "Exterior",
    title: "External Aprons",
    desc: "External aprons are the sealed joints where your wall meets the concrete slab around the outside of your property. Over time, these joints crack and separate — letting water seep underneath your home.",
    why: "Unsealed aprons lead to water damage, foundation issues, and costly repairs. A proper seal keeps moisture out and protects your property's structure.",
    benefit: "Weather-tight protection around your home's perimeter with a clean, professional finish that lasts for years.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/66c1b5216_generated_6bccb207.png",
  },
  {
    tag: "Interior",
    title: "Internal Wet Areas",
    desc: "Bathrooms, showers, laundries, and kitchens all rely on proper sealing to prevent water from getting behind tiles and into wall cavities. Old or failing silicone is one of the most common causes of mould and water damage in homes.",
    why: "Mould isn't just unsightly — it's a health hazard. Cracked or peeling silicone lets water penetrate, causing hidden damage that can cost thousands to repair.",
    benefit: "Fresh, mould-resistant silicone that keeps your wet areas sealed, hygienic, and looking brand new.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/238973bdc_generated_320ccdc6.png",
  },
  {
    tag: "Structural",
    title: "Brick Expansion Joints",
    desc: "Expansion joints in brickwork allow your walls to expand and contract with temperature changes. Without a flexible seal, these joints can crack, split, and allow water to penetrate the wall cavity.",
    why: "A failed expansion joint compromises the structural integrity of your brickwork and allows moisture ingress that leads to long-term damage.",
    benefit: "Flexible, durable seals that move with your brickwork and provide lasting weather protection.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/cbc577b4a_generated_208bc4e3.png",
  },
  {
    tag: "Concrete",
    title: "Concrete Control Joints",
    desc: "Control joints in concrete driveways, paths, and slabs are cut to control cracking. Sealing these joints prevents water, dirt, and debris from getting in — extending the life of your concrete.",
    why: "Unsealed control joints allow water infiltration that erodes the sub-base and causes premature concrete failure.",
    benefit: "Clean, sealed joints that look neat and protect your concrete investment for years to come.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/bfea0684a_generated_4271aa0a.png",
  },
  {
    tag: "Wet Areas",
    title: "Bathrooms & Kitchens",
    desc: "From shower screens and bath surrounds to kitchen splashbacks and sink edges — every joint in your wet areas needs proper sealing. We remove old, failing silicone and replace it with premium, mould-resistant sealant.",
    why: "Leaking wet area seals cause hidden mould growth, timber rot, and expensive water damage repairs.",
    benefit: "A spotless finish that prevents leaks, resists mould, and gives your bathroom or kitchen an instant refresh.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/56b2a93e8_generated_f181b6ee.png",
  },
  {
    tag: "Frames",
    title: "Windows, Doors & Frames",
    desc: "The joints around your window and door frames are critical for weather protection and energy efficiency. Gaps and cracks around frames let in drafts, moisture, and even insects.",
    why: "Poorly sealed frames waste energy, let in water, and look unprofessional. Proper sealing is a quick fix with long-term benefits.",
    benefit: "Draft-free, weather-tight frames that look sharp and protect your interior from the elements.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/ba71490f1_generated_277ab94f.png",
  },
  {
    tag: "Residential",
    title: "Residential Caulking",
    desc: "Whether you're building a new home, renovating, or just maintaining — we provide complete caulking services for residential properties across Melbourne. From external weatherproofing to internal finishing work.",
    why: "Your home is your biggest investment. Proper caulking protects it from water damage, improves energy efficiency, and keeps everything looking clean.",
    benefit: "Full-service residential caulking with clean workmanship and reliable scheduling across Melbourne.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/e0ae41aec_generated_80098609.png",
  },
  {
    tag: "Commercial",
    title: "Commercial Caulking",
    desc: "We work with builders, developers, and property managers on commercial caulking projects of all sizes. From new builds and fit-outs to scheduled maintenance — we deliver consistent, professional results.",
    why: "Commercial properties need reliable, compliant sealing that meets building standards and stands up to heavy use.",
    benefit: "Professional commercial caulking with consistent quality, compliance-ready work, and reliable timelines.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/eb0be1776_generated_1a4e423f.png",
  },
];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-[0.2em] mb-4 block">Our Services</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Professional Caulking<br />
              <span className="text-primary">& Sealing Services</span>
            </h1>
            <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
              From external weatherproofing to precision wet area sealing — we deliver clean, lasting results on every job across Melbourne.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="pb-16 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-20">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-primary/60 text-xs font-semibold uppercase tracking-widest mb-3 block">{service.tag}</span>
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{service.desc}</p>
                <div className="space-y-4 mb-8">
                  <div className="bg-card border border-white/5 rounded-xl p-4">
                    <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">Why It Matters</p>
                    <p className="text-white/40 text-sm leading-relaxed">{service.why}</p>
                  </div>
                  <div className="bg-card border border-white/5 rounded-xl p-4">
                    <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">Your Benefit</p>
                    <p className="text-white/40 text-sm leading-relaxed">{service.benefit}</p>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm transition-all duration-300 hover:gap-3"
                >
                  Get a Quote for {service.title} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}