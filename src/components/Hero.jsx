"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative bg-brand-blue min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Shapes / Subtle Pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-brand-gold rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-white rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-gold/30 bg-brand-blue-light/50 backdrop-blur-sm">
            <Building className="w-4 h-4 text-brand-gold" />
            <span className="text-sm text-brand-gold font-medium tracking-wide">Premium Properties in Gurugram</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white max-w-5xl leading-tight text-balance mb-6"
        >
          Your Trusted Real Estate <br className="hidden md:block"/> Partner in <span className="text-brand-gold">Gurugram</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 text-balance"
        >
          We specialize in premium residential, commercial spaces, and strategic investment consultation. Transparent deals by SpyderCabs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-gold text-white font-medium rounded-sm hover:bg-brand-gold-hover transition-colors group text-lg"
          >
            Consult With Us
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-gray-600 text-white font-medium rounded-sm hover:bg-white/5 transition-colors text-lg"
          >
            Explore Services
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
      >
        <span className="text-xs tracking-widest uppercase">Scroll Down</span>
        <div className="w-[1px] h-10 bg-brand-gold/50" />
      </motion.div>
    </div>
  );
}
