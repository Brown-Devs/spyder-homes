import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata = { title: "Privacy Policy | Spyder Realty" };

export default function PrivacyPolicy() {
  return (
    <PolicyPageLayout title="Privacy Policy" lastUpdated="October 2023">
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. Introduction</h2>
      <p>Welcome to Spyder Realty by SpyderCabs. We value your privacy and are committed to protecting your personal data. This privacy policy informs you how we look after your personal data when you visit our website.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. The Data We Collect</h2>
      <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
      <ul className="list-disc pl-6 mt-2 mb-4 space-y-2">
        <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
        <li><strong>Contact Data:</strong> includes email address and telephone numbers.</li>
        <li><strong>Usage Data:</strong> includes information about how you use our website, products and services.</li>
      </ul>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. How We Use Your Data</h2>
      <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data to provide our consultation services, to manage our relationship with you, and to improve our website.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. Contact Details</h2>
      <p>If you have any questions about this privacy policy or our privacy practices, please contact us at:</p>
      <p className="mt-2 font-semibold text-brand-blue">spydercabs@gmail.com</p>
      <p className="font-semibold text-brand-blue">Spyder Realty by SpyderCabs, Gurugram, Haryana, India</p>
    </PolicyPageLayout>
  );
}
