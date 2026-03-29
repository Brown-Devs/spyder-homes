import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata = { title: "Disclaimer | Spyder Realty" };

export default function Disclaimer() {
  return (
    <PolicyPageLayout title="Disclaimer" lastUpdated="October 2023">
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. General Information</h2>
      <p>The information provided by Spyder Realty by SpyderCabs on our website is for general informational purposes only. We deal in residential and commercial properties, offering buying, selling, renting, and investment consultation in Gurugram.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. No Financial Advice</h2>
      <p>While we strive to provide excellent real estate consultation, interpreting any statement on this website as guaranteed financial advice is at your own risk. The real estate market is subject to fluctuations, and any investment decisions are ultimately your responsibility.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. Property Details</h2>
      <p>Any property details, images, specifications, or pricing mentioned on this site or communicated by our representatives are subject to change without prior notice. They do not constitute a legal offering.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. No Liability</h2>
      <p>Spyder Realty by SpyderCabs, under no circumstances, shall be liable for any direct, indirect, incidental, consequential, special or exemplary damages arising out of or in connection with your access or use of our facilitation services or website.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">5. Contact Us</h2>
      <p className="mt-2 text-brand-blue font-semibold">Email: spydercabs@gmail.com</p>
      <p className="text-brand-blue font-semibold">Location: Gurugram, Haryana, India</p>
    </PolicyPageLayout>
  );
}
