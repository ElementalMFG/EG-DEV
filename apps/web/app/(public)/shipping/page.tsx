export default function ShippingPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold text-white mb-8">Shipping & Delivery</h1>

      <div className="space-y-6 text-gray-300">
        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Delivery Options</h2>
          <p>
            EG Sound and Lighting offers flexible delivery options to meet your needs:
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-white mb-3">1. Local Delivery</h3>
          <p className="mb-2">
            Available within 50 miles of our facility for both equipment sales and rentals.
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li><strong>Standard Delivery:</strong> Next business day, $50-$150 based on order size</li>
            <li><strong>Express Delivery:</strong> Same-day delivery available, $200-$400</li>
            <li><strong>White Glove Delivery:</strong> Includes setup and installation, starting at $500</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-white mb-3">2. Regional Shipping</h3>
          <p className="mb-2">
            For deliveries 50-200 miles from our facility.
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>2-3 business day delivery</li>
            <li>Freight charges calculated based on distance and weight</li>
            <li>Signature required for all deliveries</li>
            <li>Delivery to loading dock or ground floor only</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-white mb-3">3. National Shipping</h3>
          <p className="mb-2">
            We ship equipment nationwide via freight carriers.
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>5-10 business day delivery</li>
            <li>Fully insured shipping</li>
            <li>Professional packaging and handling</li>
            <li>Tracking information provided</li>
            <li>Additional fees for Alaska, Hawaii, and remote locations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Pickup Options</h2>
          <p className="mb-2">
            Save on delivery costs by picking up equipment at our facility:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Will-call pickup available Monday-Friday 8 AM - 6 PM</li>
            <li>Saturday pickup by appointment</li>
            <li>No charge for pickup</li>
            <li>Valid ID required</li>
            <li>Equipment inspection completed before departure</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Rental Equipment Delivery</h2>
          <p className="mb-2">
            For equipment rentals, we offer specialized delivery services:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li><strong>Drop-off Only:</strong> Equipment delivered to location, base rate</li>
            <li><strong>Setup Service:</strong> Professional setup and testing, +50% of delivery fee</li>
            <li><strong>Full Service:</strong> Delivery, setup, on-site support, and teardown, custom quote</li>
            <li><strong>24/7 Emergency Delivery:</strong> Available for urgent needs, premium rates apply</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Delivery Requirements</h2>
          <p className="mb-2">
            To ensure smooth delivery:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Accessible loading area or dock required</li>
            <li>Clear path to installation location</li>
            <li>Someone must be present to receive delivery</li>
            <li>Elevator access if delivering above ground floor</li>
            <li>Special requirements (stairs, narrow doorways) must be communicated in advance</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Delivery Scheduling</h2>
          <p className="mb-2">
            We work with your schedule:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Schedule delivery during checkout or contact our logistics team</li>
            <li>Delivery windows are 4-hour blocks</li>
            <li>Exact time delivery available for premium fee</li>
            <li>Evening and weekend delivery available by appointment</li>
            <li>We'll call 30 minutes before arrival</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Returns & Pickup</h2>
          <p className="mb-2">
            For rental equipment returns:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Schedule pickup when booking delivery</li>
            <li>Same rates apply for pickup as delivery</li>
            <li>Equipment must be packed and ready for pickup</li>
            <li>Pickup windows are 4-hour blocks</li>
            <li>Late pickup fees apply if equipment not ready</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Damaged in Transit</h2>
          <p>
            All shipments are fully insured. If equipment arrives damaged:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Note damage on delivery receipt</li>
            <li>Take photos of packaging and damage</li>
            <li>Contact us within 24 hours</li>
            <li>We'll arrange replacement or repair immediately</li>
            <li>No charge for shipping damage</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">Contact Logistics Team</h2>
          <p>
            Questions about shipping or delivery?
          </p>
          <div className="mt-2 ml-4">
            <p>Email: logistics@egsoundlighting.com</p>
            <p>Phone: (555) 123-4567 ext. 3</p>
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
