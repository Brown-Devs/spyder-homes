"use client";

import { motion } from "framer-motion";
import { KeyRound, Tags, Home, Briefcase, TrendingUp } from "lucide-react";

const services = [
  {
    title: "Buy Property",
    description: "Find your dream home with our extensive portfolio of premium residential properties in top Gurugram locations.",
    icon: <Home className="w-8 h-8 text-brand-gold" />
  },
  {
    title: "Sell Property",
    description: "Get the best market value for your property with our expert valuation and wide network of genuine buyers.",
    icon: <Tags className="w-8 h-8 text-brand-gold" />
  },
  {
    title: "Rent Property",
    description: "Discover verified rental homes and apartments that match your lifestyle and budget preferences seamlessly.",
    icon: <KeyRound className="w-8 h-8 text-brand-gold" />
  },
  {
    title: "Commercial Spaces",
    description: "Premium office spaces, retail shops, and commercial plots designed to elevate your business presence.",
    icon: <Briefcase className="w-8 h-8 text-brand-gold" />
  },
  {
    title: "Investment Consultation",
    description: "Strategic data-driven insights to help you make high-ROI real estate investments in growing sectors.",
    icon: <TrendingUp className="w-8 h-8 text-brand-gold" />
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-blue mb-6 border-b-2 border-brand-gold/30 pb-4 inline-block">Comprehensive Services</h3>
          <p className="text-gray-600 text-lg">
            We offer end-to-end real estate solutions tailored to your specific needs. From finding a family home to securing commercial investments, Spyder Realty is your trusted guide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-light p-8 border border-gray-100 rounded-sm hover:shadow-xl hover:border-brand-gold/50 transition-all group"
            >
              <div className="w-16 h-16 bg-white flex items-center justify-center rounded-full mb-6 border border-gray-100 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-heading font-bold text-brand-blue mb-3">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
