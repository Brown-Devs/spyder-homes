import { Building2, Eye, Target, ShieldCheck } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "About Us | Spyder Realty by SpyderCabs",
  description: "Learn about Spyder Realty's commitment to transparent real estate dealings in Gurugram, operating under the trusted SpyderCabs brand.",
};

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-brand-blue py-24 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-gold via-brand-blue to-brand-blue" />
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">About <span className="text-brand-gold">Spyder Realty</span></h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Gurugram's most trusted name in real estate, offering clarity, honesty, and premium property consultation.
          </p>
        </div>
      </section>

      {/* Intro Block */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Building2 className="w-16 h-16 text-brand-gold mx-auto mb-6" />
          <h2 className="text-3xl font-heading font-bold text-brand-blue mb-6">Who We Are</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Spyder Realty is an emerging powerhouse in the Gurugram real estate market. We specialize in residential spaces, commercial properties, and high-ROI investment opportunities. Whether you are buying a dream home, selling property, or seeking a steady rental income, we provide comprehensive consultation designed to secure your financial future.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-brand-light px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 border border-gray-100 rounded-sm shadow-sm">
            <Target className="w-12 h-12 text-brand-gold mb-6" />
            <h3 className="text-2xl font-heading font-bold text-brand-blue mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To demystify real estate investments in Gurugram by providing our clients deeply researched, accurate, and completely transparent property deals that protect their hard-earned money and foster long-term growth.
            </p>
          </div>
          <div className="bg-white p-10 border border-gray-100 rounded-sm shadow-sm">
            <Eye className="w-12 h-12 text-brand-gold mb-6" />
            <h3 className="text-2xl font-heading font-bold text-brand-blue mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the gold standard of real estate consultation in Haryana, recognized for our unwavering integrity, exceptional market insight, and commitment to putting client interests above immediate profits.
            </p>
          </div>
        </div>
      </section>

      {/* SpyderCabs Connection */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <div className="bg-brand-blue-light/5 rounded-full p-8 inline-block mb-6">
              <ShieldCheck className="w-20 h-20 text-brand-blue" />
            </div>
            <h2 className="text-3xl font-heading font-bold text-brand-blue mb-6">Why SpyderCabs?</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Spyder Realty operates under the established and trusted banner of <span className="font-semibold text-brand-blue">SpyderCabs</span>. 
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              The SpyderCabs brand represents a legacy of phenomenal customer service, promptness, and trust. By extending these exact principles to the real estate domain, we assure our clients that they are dealing with a recognized corporate entity that values reputation over short-term gains.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              This synergy allows us to operate with absolute transparency—a refreshing change in the Gurugram property market.
            </p>
          </div>
          <div className="md:w-1/2 bg-brand-light p-10 border border-brand-gold/20 rounded-sm">
            <h3 className="font-heading font-bold text-2xl text-brand-blue mb-4">Our Promise</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-brand-gold font-bold mt-1">✓</span>
                <span className="text-gray-700">100% Genuine Inventory</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-gold font-bold mt-1">✓</span>
                <span className="text-gray-700">No Hidden Brokerage Traps</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-gold font-bold mt-1">✓</span>
                <span className="text-gray-700">RERA Registered Network</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-gold font-bold mt-1">✓</span>
                <span className="text-gray-700">Legally Vetted Properties</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
