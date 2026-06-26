"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const services = [
  {
    title: "External Aprons",
    description: "Seals out water and protects against weather damage around your property's perimeter.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/66c1b5216_generated_6bccb207.png",
  },
  {
    title: "Internal Wet Areas",
    description: "Mould-resistant sealing for bathrooms, showers, laundries and kitchens.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/238973bdc_generated_320ccdc6.png",
  },
  {
    title: "Brick Expansion Joints",
    description: "Flexible seals designed to move with your property and prevent structural damage.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/cbc577b4a_generated_208bc4e3.png",
  },
  {
    title: "Concrete Control Joints",
    description: "Neat finishes that stand the test of time and keep your concrete protected.",
    image: "https://media.base44.com/images/public/6a3e59b7839a45f1829512a2/bfea0684a_generated_4271aa0a.png",
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="What We Do"
          title="We Specialise In"
          description="From external weatherproofing to internal wet area sealing — we deliver clean, lasting results on every job."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href="/services"
                className="group block bg-card border border-white/5 rounded-2xl overflow-hidden hover:border-primary/20 transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold text-base">{service.title}</h3>
                    <ArrowUpRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed">{service.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}