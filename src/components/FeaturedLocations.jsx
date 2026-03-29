"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function FeaturedLocations() {
  const locations = [
    "Golf Course Road",
    "Sohna Road",
    "DLF Phase 1-5",
    "Sector 57",
    "Sector 83",
    "New Gurgaon",
  ];

  return (
    <section className="py-20 bg-brand-blue text-white relative">
      <div className="absolute right-0 bottom-0 w-1/2 h-full bg-brand-blue-light opacity-50 skew-x-12 z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3 text-center">Prime Hotspots</h2>
        <h3 className="text-3xl md:text-5xl font-heading font-bold text-white mb-16 border-b-2 border-brand-gold/30 pb-4 inline-block">Featured Gurugram Locations</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {locations.map((loc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex items-center justify-center gap-3 p-6 bg-brand-blue-light/50 backdrop-blur-md border border-gray-700/50 rounded-sm hover:border-brand-gold transition-colors group cursor-default"
            >
              <MapPin className="w-5 h-5 text-brand-gold group-hover:scale-125 transition-transform" />
              <span className="font-medium text-lg text-gray-200">{loc}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
