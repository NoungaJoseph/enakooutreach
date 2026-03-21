"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero */}
      <section className="bg-gray-900 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('/images/africa-hero-community.jpg')] bg-cover bg-center" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl space-y-4">
          <span className="text-teal-600 font-extrabold text-[12px] uppercase tracking-[0.4em] block">Legal</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tighter">Terms & Conditions</h1>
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
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">1. Agreement to Terms</h2>
              <p>
                By accessing and using the E-NAKO OUTREACH website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of the materials (information or software) on E-NAKO OUTREACH's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Modifying or copying the materials</li>
                <li>Using the materials for any commercial purpose or for any public display</li>
                <li>Attempting to decompile or reverse engineer any software contained on the website</li>
                <li>Removing any copyright or other proprietary notations from the materials</li>
                <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">3. Disclaimer</h2>
              <p>
                The materials on E-NAKO OUTREACH's website are provided AS IS. E-NAKO OUTREACH makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">4. Limitations</h2>
              <p>
                In no event shall E-NAKO OUTREACH or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on E-NAKO OUTREACH's website, even if E-NAKO OUTREACH or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">5. Accuracy of Materials</h2>
              <p>
                The materials appearing on E-NAKO OUTREACH's website could include technical, typographical, or photographic errors. E-NAKO OUTREACH does not warrant that any of the materials on the website are accurate, complete, or current. E-NAKO OUTREACH may make changes to the materials contained on the website at any time without notice.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">6. Materials on Website</h2>
              <p>
                E-NAKO OUTREACH has not reviewed all of the sites linked to on its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by E-NAKO OUTREACH of the site. Use of any such linked website is at the user's own risk.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">7. Modifications</h2>
              <p>
                E-NAKO OUTREACH may revise these terms of service for the website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">8. Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of Cameroon, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">9. Donations</h2>
              <p>
                By making a donation through our website, you authorize us to charge your payment method for the amount specified. All donations are non-refundable unless otherwise stated. We will issue a donation receipt for tax purposes.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">10. User Content</h2>
              <p>
                Any content you submit, post, or display on our website remains your property. However, by submitting content to E-NAKO OUTREACH, you grant us a worldwide, non-exclusive, royalty-free license to use, copy, modify, and distribute that content.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">11. Prohibited Conduct</h2>
              <p>
                You agree not to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the website for any illegal purpose or in violation of any laws</li>
                <li>Engage in harassment, abuse, or threatening behavior</li>
                <li>Spread malware or harmful code</li>
                <li>Engage in any form of spam or phishing</li>
                <li>Violate anyone's intellectual property rights</li>
                <li>Attempt to gain unauthorized access to our systems</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">12. Limitation of Liability</h2>
              <p>
                TO THE FULLEST EXTENT PERMITTED BY LAW, E-NAKO OUTREACH SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES RESULTING FROM YOUR USE OR INABILITY TO USE THE WEBSITE OR SERVICES, EVEN IF E-NAKO OUTREACH HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-extrabold text-gray-900">13. Contact for Violations</h2>
              <p>
                If you believe there has been a violation of these terms, please contact us immediately:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 space-y-2">
                <p><strong>Email:</strong> enakocompanyltd@gmail.com</p>
                <p><strong>Phone:</strong> (+237) 656968374 or (+237) 670671249</p>
                <p><strong>Location:</strong> Ancient college de Travailleur, Cameroon</p>
              </div>
            </div>

            <div className="bg-teal-50 border border-teal-200 p-6 rounded-lg text-teal-900">
              <p className="text-sm">
                E-NAKO OUTREACH reserves the right to terminate your access to the website at any time, without cause or notice, which will result in the forfeiture and destruction of all information associated with you.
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
