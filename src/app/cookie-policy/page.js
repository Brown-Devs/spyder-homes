import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata = { title: "Cookie Policy | Spyder Realty" };

export default function CookiePolicy() {
  return (
    <PolicyPageLayout title="Cookie Policy" lastUpdated="October 2023">
      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. What are Cookies?</h2>
      <p>Cookies are small pieces of data, stored in text files, that are stored on your computer or other device when websites are loaded in your browser. They are widely used to "remember" you and your preferences, either for a single visit (through a "session cookie") or for multiple repeat visits (using a "persistent cookie").</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. How We Use Cookies</h2>
      <p>Spyder Realty by SpyderCabs uses cookies to understand your interaction with our website, to provide you with a more tailored experience, and to analyze traffic performance.</p>
      <ul className="list-disc pl-6 mt-2 mb-4 space-y-2">
        <li><strong>Strictly Necessary Cookies:</strong> Essential for you to browse our website and use its features.</li>
        <li><strong>Performance Cookies:</strong> Collect information on how our visitors use the site so we can improve the website experience.</li>
        <li><strong>Functionality Cookies:</strong> Allow our website to remember choices you make and provide enhanced features.</li>
      </ul>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. Controlling Cookies</h2>
      <p>You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.</p>

      <h2 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. More Information</h2>
      <p>If you have any questions or require more information about our use of cookies, please contact us:</p>
      <p className="mt-2 text-brand-blue font-semibold">spydercabs@gmail.com</p>
      <p className="text-brand-blue font-semibold">Gurugram, Haryana, India</p>
    </PolicyPageLayout>
  );
}
