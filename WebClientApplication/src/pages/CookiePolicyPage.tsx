export default function CookiePolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Cookie Policy</h1>
      <div className="w-12 h-1 bg-rose-400 rounded mb-2" />
      <p className="text-xs text-gray-400 mb-8">Last updated: May 2025</p>

      <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences and improve your experience.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">How We Use Cookies</h2>
          <p>Koskaer uses a minimal set of cookies and browser storage:</p>
          <div className="mt-3 rounded-lg border border-gray-100 overflow-hidden">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 text-gray-500 uppercase">
                <tr>
                  <th className="text-left px-4 py-3">Name</th>
                  <th className="text-left px-4 py-3">Type</th>
                  <th className="text-left px-4 py-3">Purpose</th>
                  <th className="text-left px-4 py-3">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <tr>
                  <td className="px-4 py-3 font-mono">auth-storage</td>
                  <td className="px-4 py-3">localStorage</td>
                  <td className="px-4 py-3">Stores admin authentication token</td>
                  <td className="px-4 py-3">Until logout</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono">cookie-consent</td>
                  <td className="px-4 py-3">localStorage</td>
                  <td className="px-4 py-3">Records your cookie consent choice</td>
                  <td className="px-4 py-3">1 year</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">Essential Storage</h2>
          <p>
            We only use storage that is strictly necessary for the website to function. We do not use tracking cookies, advertising cookies, or third-party analytics at this time.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">Your Choices</h2>
          <p>
            You can clear browser localStorage at any time via your browser settings. Note that clearing <code className="bg-gray-100 px-1 rounded">auth-storage</code> will log you out of any admin session.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">Changes to This Policy</h2>
          <p>
            We may update this Cookie Policy from time to time. Any changes will be reflected with an updated date at the top of this page.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-gray-800 mb-2">Contact</h2>
          <p>
            Questions about our cookie use? Contact us at{" "}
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
