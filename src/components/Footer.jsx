import Link from "next/link";
import { Building2, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue-light text-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Building2 className="w-8 h-8 text-brand-gold" />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-tight text-white">Spyder Realty</span>
                <span className="text-[10px] tracking-wider uppercase opacity-80 text-white">by SpyderCabs</span>
              </div>
            </Link>
            <p className="text-sm text-gray-300 mb-6 leading-relaxed">
              Your trusted real estate partner in Gurugram. We deal in residential and commercial properties, offering transparent and trusted property consultation.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <MapPin className="w-4 h-4 text-brand-gold" />
                <span>Gurugram, Haryana, India</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Mail className="w-4 h-4 text-brand-gold" />
                <a href="mailto:spydercabs@gmail.com" className="hover:text-brand-gold transition-colors">
                  spydercabs@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Pages 1 */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Policies</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy-policy" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Pages 2 */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4 invisible">More Policies</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/cancellation-policy" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping-delivery-policy" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-sm text-gray-300 hover:text-brand-gold transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} Spyder Realty by SpyderCabs. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Based in Gurugram, India</p>
        </div>
      </div>
    </footer>
  );
}
