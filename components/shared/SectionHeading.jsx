"use client";

import React from "react";
import { motion } from "framer-motion";

export default function SectionHeading({ label, title, description, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`mb-14 ${center ? "text-center" : ""}`}
    >
      {label && (
        <span className="text-primary text-sm font-semibold uppercase tracking-widest mb-3 block">
          {label}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-white/50 max-w-2xl text-base md:text-lg leading-relaxed mx-auto">
          {description}
        </p>
      )}
    </motion.div>
  );
}