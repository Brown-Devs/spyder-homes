import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata = { title: "Shipping & Delivery Policy | Spyder Realty" };

export default function ShippingDeliveryPolicy() {
  return (
    <PolicyPageLayout title="Shipping & Delivery Policy" lastUpdated="October 2023">
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. Nature of Services</h2>
      <p>Please note that Spyder Realty by SpyderCabs operates strictly as a real estate consultation, advisory, and facilitation company based in Gurugram, Haryana.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. No Physical Products</h2>
      <p>Because our business is entirely service and consultation-based, <strong>we do not sell, ship, or deliver any physical goods or products</strong>.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. Delivering Services</h2>
      <p>Our "delivery" of services concludes upon the successful rendering of the necessary consultation, the arrangement of property site visits, the facilitation of real estate negotiations, or the completion of required documentation concerning your residential or commercial property needs.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. Digital Documents</h2>
      <p>Receipts, booking confirmations, or consultation reports will be delivered electronically to the email address provided by the user. Hard copies of legal property documents will be handled securely through verified legal counsel or at the relevant sub-registrar office.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">5. Contact Information</h2>
      <p>If you have any questions regarding how our services are delivered, please reach out to us:</p>
      <p className="mt-2 text-brand-blue font-semibold">spydercabs@gmail.com</p>
      <p className="text-brand-blue font-semibold">Spyder Realty by SpyderCabs, Gurugram, India</p>
    </PolicyPageLayout>
  );
}
