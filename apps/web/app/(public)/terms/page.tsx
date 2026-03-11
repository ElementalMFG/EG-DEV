export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold text-white mb-8">Terms of Service</h1>

      <div className="space-y-6 text-gray-300">
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing and using the EG Sound and Lighting platform, you agree to be bound by
            these Terms of Service and all applicable laws and regulations.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">2. Services</h2>
          <p>
            EG Sound and Lighting provides audio/visual equipment sales, rentals, and event
            production services. We reserve the right to modify or discontinue services at any time.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">3. Account Responsibilities</h2>
          <p>You are responsible for:</p>
          <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
            <li>Maintaining the confidentiality of your account credentials</li>
            <li>All activities that occur under your account</li>
            <li>Notifying us immediately of any unauthorized use</li>
            <li>Providing accurate and current information</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">4. Equipment Rentals</h2>
          <p>For equipment rentals:</p>
          <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
            <li>Equipment must be returned in the same condition as provided</li>
            <li>You are responsible for any damage or loss during the rental period</li>
            <li>Late returns may incur additional fees</li>
            <li>Rental periods begin at pickup and end at return</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">5. Payments and Pricing</h2>
          <p>
            All prices are in USD and subject to change. Payment is due at the time of order unless
            otherwise arranged. We accept major credit cards and approved payment methods.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">6. Cancellations and Refunds</h2>
          <p>
            Cancellation policies vary by service type. Equipment rentals canceled within 48 hours
            of the rental start date may incur cancellation fees. Contact us for specific refund
            policies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">7. Liability</h2>
          <p>
            EG Sound and Lighting is not liable for indirect, incidental, or consequential damages
            arising from the use of our services or equipment. Our total liability shall not exceed
            the amount paid for the specific service or rental.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">8. Intellectual Property</h2>
          <p>
            All content, trademarks, and intellectual property on this platform are owned by EG
            Sound and Lighting and protected by copyright laws.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">9. Governing Law</h2>
          <p>
            These Terms are governed by the laws of the jurisdiction in which EG Sound and Lighting
            operates, without regard to conflict of law provisions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">10. Contact Information</h2>
          <p>
            For questions about these Terms of Service, contact us at:
          </p>
          <div className="mt-2 ml-4">
            <p>Email: legal@egsoundlighting.com</p>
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
