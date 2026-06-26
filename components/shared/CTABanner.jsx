"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-12 md:p-16"
      >
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
          Need clean caulking that lasts?
        </h2>
        <p className="text-white/50 mb-8 text-lg">
          Send through a few details and we'll get back to you with a free quote.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-black px-8 py-4 rounded-lg font-semibold text-base transition-all duration-300 hover:gap-3"
        >
          Get a Free Quote <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </section>
  );
}