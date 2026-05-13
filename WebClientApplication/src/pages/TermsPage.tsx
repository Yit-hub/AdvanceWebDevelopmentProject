export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Terms and Conditions</h1>
      <div className="w-12 h-1 bg-rose-400 rounded mb-2" />
      <p className="text-xs text-gray-400 mb-8">Last updated: May 2025</p>

      <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">1. Acceptance of Terms</h2>
          <p>
            By accessing or using Koskaer ("the Service"), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use the Service.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">2. Nature of Service</h2>
          <p>
            Koskaer is an informational catalogue only. We do not sell, distribute, or endorse any product listed on the platform. All product information is provided for reference purposes only.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">3. Accuracy of Information</h2>
          <p>
            We make reasonable efforts to ensure that product information, including ingredient lists and usage instructions, is accurate and up to date. However, we cannot guarantee the completeness or accuracy of any information displayed. Product formulations may change without notice. Always refer to the product packaging or the manufacturer for the most current information.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">4. No Medical Advice</h2>
          <p>
            Nothing on this platform constitutes medical or dermatological advice. If you have a skin condition or allergy, consult a qualified healthcare professional before using any skincare product. We are not liable for any adverse reactions resulting from product use.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">5. Intellectual Property</h2>
          <p>
            All content on this platform, including text, design, and data, is the property of Koskaer unless otherwise noted. Product names and brand names are trademarks of their respective owners and are used for identification purposes only.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">6. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, Koskaer shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of the Service or reliance on any information provided herein.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">7. Changes to Terms</h2>
          <p>
            We reserve the right to update these Terms at any time. Continued use of the Service after changes are posted constitutes acceptance of the updated Terms.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">8. Contact</h2>
          <p>
            For questions about these Terms, contact us at{" "}
            <a href="mailto:hello@koskaer.com" className="text-rose-500 hover:underline">
              hello@koskaer.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
