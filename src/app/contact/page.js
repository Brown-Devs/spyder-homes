import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Us | Spyder Realty by SpyderCabs",
  description: "Get in touch with Spyder Realty for premium real estate consultation, buying, selling, or renting properties in Gurugram.",
};

export default function ContactPage() {
  return (
    <div className="pt-20 min-h-screen bg-brand-light">
      {/* Title */}
      <section className="bg-brand-blue py-16 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Contact <span className="text-brand-gold">Us</span></h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Reach out to us for expert real estate consultation and investment guidance in Gurugram.
        </p>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Details */}
          <div>
            <h2 className="text-sm font-bold tracking-widest text-brand-gold uppercase mb-3">Get In Touch</h2>
            <h3 className="text-3xl font-heading font-bold text-brand-blue mb-8">We're Here to Help</h3>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Have a question about a property? Looking to invest or to list your home for sale? Our team of experts is ready to assist you.
            </p>

            <div className="space-y-8">


              <div className="flex items-start gap-5">
                <div className="bg-white p-3 rounded-full border border-gray-100 shadow-sm flex-shrink-0">
                  <Mail className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-brand-blue text-lg mb-1">Email Address</h4>
                  <p className="text-gray-600 mb-2">For consultation and business inquiries:</p>
                  <a href="mailto:spidercab0786@gmail.com" className="text-brand-blue font-semibold hover:text-brand-gold transition-colors inline-block px-4 py-2 bg-brand-gold/10 rounded-sm">
                    spidercab0786@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-white p-3 rounded-full border border-gray-100 shadow-sm flex-shrink-0">
                  <Phone className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-brand-blue text-lg mb-1">Phone Number</h4>
                  <p className="text-gray-600 mb-2">Speak to our consultants directly:</p>
                  <span className="text-brand-blue font-semibold">+91 9410441786</span>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-white p-3 rounded-full border border-gray-100 shadow-sm flex-shrink-0">
                  <Clock className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-brand-blue text-lg mb-1">Working Hours</h4>
                  <p className="text-gray-600">
                    Monday - Saturday: 10:00 AM - 7:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-gray-200 w-full h-full min-h-[400px] rounded-sm overflow-hidden shadow-md">
            <iframe
              title="Spyder Realty Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.571408821033!2d77.05437!3d28.43209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d186259fbb0ad%3A0xe213bfe8de05a1d7!2sGurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
