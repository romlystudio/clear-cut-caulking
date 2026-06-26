"use client";

import React from "react";
import { motion } from "framer-motion";
import { Ruler, Sparkles, Shield, CloudRain, Building2, MapPin } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const features = [
  { icon: Ruler, title: "Neat & Precise", desc: "Every line is straight, clean, and finished to perfection." },
  { icon: Sparkles, title: "Clean Finishes", desc: "No mess, no shortcuts — just a polished result every time." },
  { icon: Shield, title: "Premium Materials", desc: "We use only professional-grade sealants built to last." },
  { icon: CloudRain, title: "Weather Resistant", desc: "Sealing that protects against Melbourne's toughest conditions." },
  { icon: Building2, title: "Resi & Commercial", desc: "From family homes to large commercial builds — we do both." },
  { icon: MapPin, title: "Local Melbourne", desc: "Servicing across Melbourne with reliable, on-time scheduling." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="The Difference"
          title="Why Choose Clear Cut Caulk"
          description="We're not just another trade — we're specialists in delivering precise, reliable, lasting caulking and sealing across Melbourne."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-7 rounded-2xl border border-white/5 bg-background hover:border-primary/15 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}