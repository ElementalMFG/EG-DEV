export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>

      <div className="space-y-6 text-gray-300">
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">1. Information We Collect</h2>
          <p>
            EG Sound and Lighting collects information that you provide directly to us when you:
          </p>
          <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
            <li>Create an account</li>
            <li>Make a purchase or rental</li>
            <li>Request a quote</li>
            <li>Contact customer support</li>
            <li>Subscribe to our newsletter</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
            <li>Process your orders and rentals</li>
            <li>Provide customer support</li>
            <li>Send you order updates and notifications</li>
            <li>Improve our services</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">3. Information Sharing</h2>
          <p>
            We do not sell your personal information. We may share your information with:
          </p>
          <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
            <li>Service providers who assist in our operations</li>
            <li>Payment processors for transaction handling</li>
            <li>Legal authorities when required by law</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal
            information against unauthorized access, alteration, disclosure, or destruction.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
            <li>Access your personal information</li>
            <li>Correct inaccurate information</li>
            <li>Request deletion of your information</li>
            <li>Opt-out of marketing communications</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">6. Cookies</h2>
          <p>
            We use cookies and similar technologies to enhance your browsing experience, analyze
            site traffic, and understand user behavior. You can control cookies through your
            browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">7. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at:
          </p>
          <div className="mt-2 ml-4">
            <p>Email: privacy@egsoundlighting.com</p>
            <p>Phone: (555) 123-4567</p>
            <p>Address: 123 Professional Drive, Audio City, AC 12345</p>
          </div>
        </section>

        <section className="pt-4 border-t border-gray-800">
          <p className="text-sm text-gray-400">
            Last updated: January 2025
          </p>
        </section>
      </div>
    </div>
  )
}
