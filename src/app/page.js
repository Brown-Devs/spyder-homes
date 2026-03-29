import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedLocations from "@/components/FeaturedLocations";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Spyder Realty | Premium Real Estate in Gurugram",
  description: "Find your perfect residential or commercial property in Gurugram with Spyder Realty.",
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Services />
      <WhyChooseUs />
      <FeaturedLocations />
      
      {/* CTA Section */}
      <section className="py-24 bg-brand-light text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-blue mb-6">Ready to find your dream property?</h2>
          <p className="text-xl text-gray-600 mb-10">
            Let us guide you through the property market in Gurugram with transparency and expertise.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-gold text-white font-medium rounded-sm hover:bg-brand-gold-hover transition-colors group text-lg"
          >
            Contact Spyder Realty
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
