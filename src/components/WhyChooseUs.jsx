"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Handshake, ThumbsUp, MapPin } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-brand-gold" />,
      title: "100% Genuine Properties",
      description: "We verify every document to ensure you invest safely."
    },
    {
      icon: <Handshake className="w-10 h-10 text-brand-gold" />,
      title: "Transparent Dealings",
      description: "No hidden charges, no fake promises. Honest consultation only with SpyderCabs guarantees."
    },
    {
      icon: <MapPin className="w-10 h-10 text-brand-gold" />,
      title: "Gurugram Experts",
      description: "Deep knowledge about every sector, future growth, and ROI in Gurugram."
    },
    {
      icon: <ThumbsUp className="w-10 h-10 text-brand-gold" />,
      title: "End-to-End Support",
      description: "From property discovery to final registry, we are with you."
    }
  ];

  return (
    <section className="py-20 bg-brand-light relative">
      <div className="absolute left-0 top-0 w-1/3 h-full bg-brand-gold/5 blur-3xl z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Your Trust, Our Priority</h2>
            <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-blue mb-6">Why Choose <br /><span className="text-brand-gold">Spyder Realty?</span></h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              In a crowded market, finding a genuine partner can be hard. Under the trusted umbrella of <span className="font-semibold">SpyderCabs</span>, Spyder Realty is built on a foundation of unyielding integrity and absolute transparency. We do not deal in fake testimonials; our reputation is built on real trust.
            </p>
            <div className="border-l-4 border-brand-gold pl-6 py-2">
              <p className="font-heading italic text-xl text-brand-blue">
                "We provide consultation that respects your hard-earned money. No fluff, just factual market insights."
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {points.map((pt, idx) => (
              <div key={idx} className="bg-white p-6 shadow-sm border border-gray-100 rounded-sm hover:-translate-y-2 transition-transform duration-300">
                <div className="mb-4">{pt.icon}</div>
                <h4 className="font-bold text-brand-blue text-lg mb-2">{pt.title}</h4>
                <p className="text-gray-600 text-sm">{pt.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
