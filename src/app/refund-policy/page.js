import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata = { title: "Refund Policy | Spyder Realty" };

export default function RefundPolicy() {
  return (
    <PolicyPageLayout title="Refund Policy" lastUpdated="October 2023">
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. General Policy</h2>
      <p>Spyder Realty by SpyderCabs operates primarily as a real estate consultation and advisory firm in Gurugram. Due to the nature of our business, our refund policy reflects the advisory and facilitation services we offer.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. Consultation Charges</h2>
      <p>Any advance consultation charges, booking amounts, or service fees paid to Spyder Realty are subject to review on a case-by-case basis. If the anticipated services have already been rendered or initiated, fees are generally non-refundable.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. Booking Deposits</h2>
      <p>Deposits made toward reserving a specific residential or commercial property are transferred directly to the property developer or owner. Refund of such booking deposits is exclusively governed by the terms and conditions outlined by the respective developer or seller, and Spyder Realty holds no liability for the same.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. Process for Requesting a Review</h2>
      <p>If you believe you are entitled to a refund or your specific situation warrants a review of paid consultation charges, you may submit a written request to us.</p>
      
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">5. Contact Information</h2>
      <p>Please contact our support team regarding refund requests:</p>
      <p className="mt-2 font-semibold text-brand-blue">Email: spydercabs@gmail.com</p>
      <p className="font-semibold text-brand-blue">Location: Gurugram, Haryana, India</p>
    </PolicyPageLayout>
  );
}
