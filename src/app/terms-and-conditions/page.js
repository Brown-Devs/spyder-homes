import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata = { title: "Terms & Conditions | Spyder Realty" };

export default function TermsAndConditions() {
  return (
    <PolicyPageLayout title="Terms & Conditions" lastUpdated="October 2023">
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. Acceptance of Terms</h2>
      <p>By accessing and using the services provided by Spyder Realty by SpyderCabs, you accept and agree to be bound by the terms and provisions of this agreement.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. Description of Service</h2>
      <p>Spyder Realty provides real estate consultation, property listing, residential and commercial property dealing, and investment guidance in Gurugram, Haryana.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. User Conduct</h2>
      <p>You agree to use our website and services only for lawful purposes. You are prohibited from using our site to engage in any fraudulent activity or to transmit any unlawful, threatening, libelous, defamatory, or otherwise objectionable material.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. Intellectual Property</h2>
      <p>All content included on this site, such as text, graphics, logos, images, and software, is the property of Spyder Realty or its content suppliers and is protected by international copyright laws.</p>
      
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">5. Contact Information</h2>
      <p>For any inquiries regarding these terms, please contact us at spydercabs@gmail.com.</p>
    </PolicyPageLayout>
  );
}
