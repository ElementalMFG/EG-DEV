export default function ReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold text-white mb-8">Returns & Refunds</h1>

      <div className="space-y-6 text-gray-300">
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Equipment Purchase Returns</h2>
          <p className="mb-4">
            We want you to be completely satisfied with your purchase. If you're not happy with your
            equipment, we offer a flexible return policy.
          </p>

          <h3 className="text-xl font-semibold text-white mb-3">30-Day Return Window</h3>
          <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
            <li>Returns accepted within 30 days of delivery</li>
            <li>Equipment must be in original condition</li>
            <li>Original packaging required</li>
            <li>All accessories and documentation must be included</li>
            <li>No signs of use or wear (unless defective)</li>
          </ul>

          <h3 className="text-xl font-semibold text-white mb-3">Return Process</h3>
          <ol className="list-decimal list-inside space-y-2 ml-4">
            <li>Contact customer service to initiate return</li>
            <li>Receive return authorization (RA) number</li>
            <li>Pack equipment securely in original packaging</li>
            <li>Include RA number on outside of package</li>
            <li>Ship to our facility (return shipping fees apply)</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Refund Policy</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Full refund for unopened items</li>
            <li>Full refund minus 15% restocking fee for opened items</li>
            <li>No restocking fee for defective items</li>
            <li>Refunds processed within 5-7 business days after receiving return</li>
            <li>Original payment method will be credited</li>
            <li>Shipping costs are non-refundable (except for defective items)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Non-Returnable Items</h2>
          <p className="mb-2">
            The following items cannot be returned:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Custom or special-order equipment</li>
            <li>Software licenses (unless defective)</li>
            <li>Consumables (cables, batteries, etc.) if packaging is opened</li>
            <li>Items purchased on clearance or final sale</li>
            <li>Equipment showing signs of misuse or damage</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Defective or Damaged Items</h2>
          <p className="mb-4">
            If you receive defective or damaged equipment:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Contact us immediately (within 48 hours of delivery)</li>
            <li>Provide photos of damage or description of defect</li>
            <li>We'll arrange immediate replacement or repair</li>
            <li>No restocking fee for defective items</li>
            <li>We cover return shipping for defective items</li>
            <li>Expedited replacement shipping at no charge</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Equipment Rental Returns</h2>
          <p className="mb-4">
            Different policies apply for equipment rentals:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Equipment must be returned by agreed-upon date and time</li>
            <li>Late returns incur additional daily rental charges</li>
            <li>Equipment inspected upon return</li>
            <li>Security deposit returned 3-5 business days after inspection</li>
            <li>Damage charges assessed based on repair costs</li>
          </ul>
          <p className="mt-3">
            See our <a href="/rental-terms" className="text-neon-green hover:underline">Rental Terms</a> page
            for complete rental return policies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Exchanges</h2>
          <p className="mb-4">
            Want to exchange for different equipment?
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Contact us to arrange exchange</li>
            <li>Same policies as returns apply</li>
            <li>If exchanging for higher-value item, pay difference</li>
            <li>If exchanging for lower-value item, receive refund for difference</li>
            <li>We cover shipping for exchanges due to our error</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Warranty Returns</h2>
          <p className="mb-4">
            Equipment covered by manufacturer warranty:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Contact us first - we'll coordinate with manufacturer</li>
            <li>Warranty coverage varies by manufacturer</li>
            <li>Most warranties are 1-3 years</li>
            <li>Warranty does not cover misuse or accidental damage</li>
            <li>Extended warranties available at time of purchase</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Return Shipping</h2>
          <p className="mb-4">
            Guidelines for shipping returns:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Customer responsible for return shipping costs (except defective items)</li>
            <li>Use insured shipping with tracking</li>
            <li>Pack equipment securely to prevent damage in transit</li>
            <li>We recommend using original packaging</li>
            <li>EG Sound and Lighting not responsible for items lost or damaged in return shipping</li>
          </ul>
          <p className="mt-3">
            <strong>Return Address:</strong><br />
            EG Sound and Lighting<br />
            Returns Department<br />
            123 Professional Drive<br />
            Audio City, AC 12345
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">International Returns</h2>
          <p>
            International customers are responsible for all return shipping costs, customs fees, and
            import duties. Refunds issued in USD. Contact us before initiating international return.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Contact Returns Department</h2>
          <p>
            Questions about returns or need to initiate a return?
          </p>
          <div className="mt-2 ml-4">
            <p>Email: returns@egsoundlighting.com</p>
            <p>Phone: (555) 123-4567 ext. 2</p>
            <p>Hours: Monday-Friday 8 AM - 6 PM</p>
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
