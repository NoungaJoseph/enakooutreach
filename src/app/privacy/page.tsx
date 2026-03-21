"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero */}
      <section className="bg-gray-900 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('/images/africa-hero-teachers.jpg')] bg-cover bg-center" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl space-y-4">
          <span className="text-teal-600 font-extrabold text-[12px] uppercase tracking-[0.4em] block">Legal</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tighter">Privacy Policy</h1>
          <p className="text-gray-300 text-lg font-medium">Last updated: March 21, 2026</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <Link href="/" className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-extrabold mb-12 transition-all">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </Link>

          <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">1. Introduction</h2>
              <p>
                E-NAKO OUTREACH ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and interact with our services.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">2. Information We Collect</h2>
              <p>We may collect information about you in a variety of ways. The information we may collect on the site includes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Personal Data:</strong> Name, email address, phone number, mailing address, and other details you voluntarily provide.</li>
                <li><strong>Payment Information:</strong> Credit card or payment method details for donations (processed securely through third parties).</li>
                <li><strong>Device Information:</strong> Browser type, IP address, operating system, and browsing behavior.</li>
                <li><strong>Cookies:</strong> Information stored on your device to enhance user experience.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">3. How We Use Your Information</h2>
              <p>We use the information we collect for purposes including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Processing and fulfilling donations and requests</li>
                <li>Sending newsletters and updates about our campaigns</li>
                <li>Responding to inquiries and support requests</li>
                <li>Improving our website and services</li>
                <li>Complying with legal obligations</li>
                <li>Preventing fraud and ensuring security</li>
                <li>Communicating important updates and changes to our policies</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">4. Sharing Your Information</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share information with:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Service providers who assist in operating our website and conducting our business</li>
                <li>Payment processors to securely process donations</li>
                <li>Government authorities when required by law</li>
                <li>Other nonprofit partners involved in our campaigns</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">5. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">6. Your Rights</h2>
              <p>
                Depending on your location, you may have rights including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access to your personal data</li>
                <li>Correction of inaccurate data</li>
                <li>Deletion of your data</li>
                <li>Opting out of marketing communications</li>
                <li>Data portability</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">7. Cookies</h2>
              <p>
                Our website uses cookies to improve functionality and user experience. You can control cookie settings through your browser. Disabling cookies may affect site functionality.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">8. Third-Party Links</h2>
              <p>
                Our website may contain links to external websites. We are not responsible for the privacy practices of third-party websites. We encourage you to review their privacy policies.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">9. Children's Privacy</h2>
              <p>
                Our website is not intended for children under 13. We do not knowingly collect personal information from children under 13. If we become aware of such collection, we will promptly delete the information.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">10. Policy Updates</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the date at the top of this policy and posting the updated policy on our website.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">11. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 space-y-2">
                <p><strong>Email:</strong> enakocompanyltd@gmail.com</p>
                <p><strong>Phone:</strong> (+237) 656968374</p>
                <p><strong>Location:</strong> Ancient college de Travailleur, Cameroon</p>
              </div>
            </div>

            <div className="bg-teal-50 border border-teal-200 p-6 rounded-lg text-teal-900">
              <p className="text-sm">
                By using E-NAKO OUTREACH's website, you consent to our Privacy Policy. If you do not agree with our practices, please do not use our website.
              </p>
            </div>
          </div>

          <Link href="/" className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-extrabold mt-12 transition-all">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
