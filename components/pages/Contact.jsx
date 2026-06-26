"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Instagram, Send, Upload, X, CheckCircle2 } from "lucide-react";

const serviceOptions = [
  "External Aprons",
  "Internal Wet Areas",
  "Brick Expansion Joints",
  "Concrete Control Joints",
  "Bathrooms & Kitchens",
  "Windows, Doors & Frames",
  "Residential Caulking",
  "Commercial Caulking",
  "Other",
];

const processSteps = [
  { num: "01", title: "We Review", desc: "We'll look over your photos and details within 24 hours." },
  { num: "02", title: "You Get a Quote", desc: "A clear, upfront quote with no hidden costs or surprises." },
  { num: "03", title: "We Seal", desc: "Book a time, we do the job, you get a clean finish." },
];

const emptyForm = {
  full_name: "",
  phone: "",
  email: "",
  suburb: "",
  service_needed: "",
  property_type: "",
  preferred_contact: "Either",
  message: "",
};

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [photos, setPhotos] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const previews = files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setPhotos((prev) => [...prev, ...previews]);
  };

  const removePhoto = (index) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.full_name || !form.phone || !form.email) {
      setError("Please fill in your name, phone and email before submitting.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          photo_names: photos.map((photo) => photo.name),
        }),
      });

      if (!response.ok) throw new Error("Quote request failed");
      setSubmitted(true);
    } catch (err) {
      setError("Something went wrong. Please try again or contact Clear Cut Caulk directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-white mb-3">Quote Request Sent!</h2>
          <p className="text-white/50 mb-8">Thanks for getting in touch. We'll review your details and get back to you within 24 hours.</p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm(emptyForm);
              setPhotos([]);
            }}
            className="text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Submit Another Request
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <section className="pt-32 pb-12 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-primary text-sm font-semibold uppercase tracking-[0.2em] mb-4 block">Contact Us</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">Get a Free Quote</h1>
            <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
              Send through your details and a few photos — we'll get back to you with a clear, no-obligation quote.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-12 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-card border border-white/5 rounded-2xl p-6 text-center"
              >
                <span className="text-primary text-2xl font-heading font-bold">{step.num}</span>
                <h4 className="text-white font-semibold mt-2 mb-1">{step.title}</h4>
                <p className="text-white/40 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Call Us</h3>
              <a href="tel:0400000000" className="text-primary hover:text-primary/80 text-xl font-heading font-semibold transition-colors">
                0400 000 000
              </a>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Email Us</h3>
              <a href="mailto:info@clearcutcaulk.com.au" className="text-white/60 hover:text-primary text-sm transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" /> info@clearcutcaulk.com.au
              </a>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Follow Us</h3>
              <a href="https://www.instagram.com/clear_cut_caulk_/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary text-sm transition-colors flex items-center gap-2">
                <Instagram className="w-4 h-4" /> @clear_cut_caulk_
              </a>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Service Area</h3>
              <div className="text-white/60 text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Greater Melbourne, VIC
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="bg-card border border-white/5 rounded-2xl p-8">
              <h3 className="text-white font-heading text-xl font-semibold mb-6">Request a Free Quote</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1.5 block">Full Name *</label>
                    <input type="text" value={form.full_name} onChange={(e) => updateField("full_name", e.target.value)} className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/20 focus:border-primary/50 focus:outline-none transition-colors" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1.5 block">Phone Number *</label>
                    <input type="tel" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/20 focus:border-primary/50 focus:outline-none transition-colors" placeholder="0400 000 000" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1.5 block">Email *</label>
                    <input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/20 focus:border-primary/50 focus:outline-none transition-colors" placeholder="you@email.com" />
                  </div>
                  <div>
                    <label className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1.5 block">Suburb</label>
                    <input type="text" value={form.suburb} onChange={(e) => updateField("suburb", e.target.value)} className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/20 focus:border-primary/50 focus:outline-none transition-colors" placeholder="e.g. Brighton" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1.5 block">Service Needed</label>
                    <select value={form.service_needed} onChange={(e) => updateField("service_needed", e.target.value)} className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-primary/50 focus:outline-none transition-colors appearance-none">
                      <option value="">Select a service</option>
                      {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1.5 block">Property Type</label>
                    <select value={form.property_type} onChange={(e) => updateField("property_type", e.target.value)} className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-primary/50 focus:outline-none transition-colors appearance-none">
                      <option value="">Select type</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1.5 block">Preferred Contact Method</label>
                  <div className="flex flex-wrap gap-4">
                    {["Phone", "Email", "Either"].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="contact_pref" checked={form.preferred_contact === option} onChange={() => updateField("preferred_contact", option)} className="accent-primary" />
                        <span className="text-white/60 text-sm">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1.5 block">Message / Job Details</label>
                  <textarea rows={4} value={form.message} onChange={(e) => updateField("message", e.target.value)} className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/20 focus:border-primary/50 focus:outline-none transition-colors resize-none" placeholder="Tell us about the job..." />
                </div>
                <div>
                  <label className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1.5 block">Upload Photos</label>
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 hover:border-primary/30 rounded-xl p-6 cursor-pointer transition-colors">
                    <Upload className="w-6 h-6 text-white/30 mb-2" />
                    <span className="text-white/40 text-sm">Click to upload photos of the area</span>
                    <span className="text-white/20 text-xs mt-1">JPG, PNG — helps us quote accurately</span>
                    <input type="file" multiple accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                  {photos.length > 0 && (
                    <div className="flex flex-wrap gap-3 mt-3">
                      {photos.map((photo, i) => (
                        <div key={`${photo.name}-${i}`} className="relative w-20 h-20 rounded-lg overflow-hidden group">
                          <img src={photo.url} alt={photo.name} className="w-full h-full object-cover" />
                          <button type="button" onClick={() => removePhoto(i)} className="absolute top-1 right-1 w-5 h-5 bg-black/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Remove photo">
                            <X className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {error && <p className="text-sm text-red-400">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-black px-8 py-4 rounded-lg font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>Request Free Quote <Send className="w-4 h-4" /></>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
