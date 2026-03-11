export default function RentalTermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold text-white mb-8">Rental Terms & Conditions</h1>

      <div className="space-y-6 text-gray-300">
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">1. Rental Agreement</h2>
          <p>
            By renting equipment from EG Sound and Lighting, you agree to these terms and conditions.
            The rental agreement begins when you pick up the equipment and ends when it is returned
            and inspected by our staff.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">2. Rental Period</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Rental periods are calculated in 24-hour increments starting from pickup time</li>
            <li>Equipment must be returned by the agreed-upon date and time</li>
            <li>Late returns will incur additional daily rental charges</li>
            <li>Early returns do not qualify for refunds unless agreed upon in writing</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">3. Security Deposit</h2>
          <p>
            A security deposit is required for all rentals. The deposit amount varies based on the
            total rental value. Deposits are held on your payment method and released 3-5 business
            days after equipment is returned in acceptable condition.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">4. Equipment Condition</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>All equipment is inspected before and after rental</li>
            <li>You are responsible for equipment in the condition provided</li>
            <li>Normal wear and tear is acceptable</li>
            <li>Damage beyond normal use will be charged at repair or replacement cost</li>
            <li>Report any issues immediately upon pickup</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">5. Renter Responsibilities</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Use equipment only for its intended purpose</li>
            <li>Operate equipment safely and according to manufacturer guidelines</li>
            <li>Keep equipment secure and protected from theft or damage</li>
            <li>Do not sublet or transfer equipment to third parties</li>
            <li>Maintain equipment in clean condition during rental</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">6. Loss or Theft</h2>
          <p>
            Renter is fully responsible for lost or stolen equipment. Full replacement value will be
            charged if equipment cannot be recovered. We strongly recommend obtaining event insurance
            that covers rented equipment.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">7. Damage Protection</h2>
          <p>
            Optional damage protection coverage is available for 10% of the rental cost. This covers
            accidental damage but does not cover theft, loss, or gross negligence.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">8. Cancellation Policy</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Cancellations 7+ days before rental: Full refund</li>
            <li>Cancellations 48 hours - 7 days before: 50% refund</li>
            <li>Cancellations within 48 hours: No refund</li>
            <li>Weather-related cancellations are handled case-by-case</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">9. Delivery and Pickup</h2>
          <p>
            Delivery and pickup services are available for an additional fee. Delivery times are
            estimates and not guaranteed. Renter must be present for delivery and pickup, or designate
            an authorized representative.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">10. Technical Support</h2>
          <p>
            24/7 technical support is available for all rentals. Basic troubleshooting is included.
            On-site technical support is available for an additional fee.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">11. Liability</h2>
          <p>
            EG Sound and Lighting is not liable for any indirect, incidental, or consequential damages
            arising from equipment use. Renter assumes all risk for equipment operation and event success.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">12. Contact Information</h2>
          <p>
            Questions about rental terms? Contact us:
          </p>
          <div className="mt-2 ml-4">
            <p>Email: rentals@egsoundlighting.com</p>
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
