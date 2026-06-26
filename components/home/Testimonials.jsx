"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const reviews = [
  {
    text: "Had all the external aprons done on our new build. The finish was unreal — clean, neat lines and no mess left behind. Highly recommend.",
    name: "Mark T.",
    location: "Doncaster, VIC",
  },
  {
    text: "Our bathroom silicone was old and mouldy. Clear Cut Caulk replaced all of it in a couple of hours. Looks brand new. Great communication and fair pricing.",
    name: "Sarah K.",
    location: "Brighton, VIC",
  },
  {
    text: "Used them for a commercial fit-out in the CBD. Professional crew, reliable, and the quality of work speaks for itself. Will be using them again for sure.",
    name: "James R.",
    location: "South Yarra, VIC",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="What Our Clients Say"
          title="Real Reviews, Real Results"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-white/5 rounded-2xl p-8 hover:border-primary/15 transition-all duration-500"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-5" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-6">"{review.text}"</p>
              <div>
                <p className="text-white font-semibold text-sm">{review.name}</p>
                <p className="text-white/30 text-xs">{review.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}