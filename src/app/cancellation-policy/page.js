import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata = { title: "Cancellation Policy | Spyder Realty" };

export default function CancellationPolicy() {
  return (
    <PolicyPageLayout title="Cancellation Policy" lastUpdated="October 2023">
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. Cancellation of Consultation</h2>
      <p>If you wish to cancel an upcoming real estate consultation or site visit, we kindly request that you inform us at least 24 hours in advance. This allows us to reallocate our resources and serve other clients effectively.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. Cancellation of Property Bookings</h2>
      <p>Any property booking amount paid through Spyder Realty is transferred to the respective builder/developer. The cancellation of such bookings is subject to the cancellation policies of the specific builder or property owner.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. Advance Payments</h2>
      <p>Any advance consultation charges or booking amounts are subject to review. We evaluate cancellation and refund requests for consultation fees on a case-by-case basis. If substantial work has already been completed, cancellation will not yield a return of the consultation fee.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. How to Cancel</h2>
      <p>To cancel an appointment or initiate a discussion regarding a service cancellation, please contact us immediately.</p>
      
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">5. Contact Information</h2>
      <p className="mt-2 text-brand-blue font-semibold">Email: spydercabs@gmail.com</p>
      <p className="text-brand-blue font-semibold">Spyder Realty by SpyderCabs, Gurugram, Haryana, India</p>
    </PolicyPageLayout>
  );
}
