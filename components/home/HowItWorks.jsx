"use client";

import React from "react";
import { motion } from "framer-motion";
import { Camera, FileText, CalendarCheck, CheckCircle2 } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const steps = [
  { num: "01", icon: Camera, title: "Send Through Photos", desc: "Snap a few photos of the area that needs work and send them through." },
  { num: "02", icon: FileText, title: "Get a Free Quote", desc: "We'll review your photos and provide a clear, upfront quote." },
  { num: "03", icon: CalendarCheck, title: "Book a Time", desc: "Pick a time that suits you and we'll lock in the job." },
  { num: "04", icon: CheckCircle2, title: "Clean Finish Completed", desc: "We complete the work to the highest standard — every time." },
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="How It Works"
          title="Simple, Clean, Professional"
          description="Getting your property sealed properly is easier than you think. Here's how it works."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="text-center"
            >
              <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                <step.icon className="w-7 h-7 text-primary" />
                <span className="absolute -top-2 -right-2 bg-primary text-black text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center">
                  {step.num}
                </span>
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}