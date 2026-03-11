import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQPage() {
  const faqs = [
    {
      question: "How do I rent equipment?",
      answer: "Browse our equipment catalog, add items to your cart, select your rental dates, and complete checkout. You'll receive a confirmation email with pickup details."
    },
    {
      question: "What are your rental periods?",
      answer: "We offer flexible rental periods from 1 day to several weeks. Rental periods begin at pickup and end when you return the equipment to our facility."
    },
    {
      question: "Do you offer delivery and setup services?",
      answer: "Yes! We provide delivery, setup, and teardown services for an additional fee. Contact us for a custom quote based on your event location and requirements."
    },
    {
      question: "What if I need to cancel or modify my rental?",
      answer: "Cancellations or modifications made more than 48 hours before your rental start date receive a full refund. Within 48 hours, cancellation fees may apply."
    },
    {
      question: "What happens if equipment is damaged?",
      answer: "You're responsible for equipment during the rental period. We offer optional damage protection coverage. Minor wear and tear is expected, but significant damage will be charged at repair cost."
    },
    {
      question: "Do you require a security deposit?",
      answer: "Yes, we hold a security deposit on your payment method during the rental period. It's released 3-5 business days after equipment is returned in good condition."
    },
    {
      question: "Can I extend my rental period?",
      answer: "Yes, if the equipment is available. Contact us before your return date to arrange an extension. Additional charges will apply."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express, Discover) and approved business accounts with NET-30 terms."
    },
    {
      question: "Do you offer technical support?",
      answer: "Yes! We provide 24/7 technical support for all rentals. Call our support hotline or access our knowledge base for troubleshooting guides."
    },
    {
      question: "Can I test equipment before my event?",
      answer: "Absolutely! We encourage pickup a day early to test your equipment. You can also schedule a demo at our facility before committing to a rental."
    },
    {
      question: "What's included with equipment rentals?",
      answer: "All necessary cables, power supplies, and basic accessories are included. Specialized accessories or additional items can be added to your rental."
    },
    {
      question: "Do you offer discounts for long-term rentals?",
      answer: "Yes! We have tiered pricing for weekly and monthly rentals. Contact our sales team for custom quotes on extended rental periods."
    }
  ]

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Frequently Asked Questions</h1>
        <p className="text-gray-400">
          Find answers to common questions about our services, rentals, and policies.
        </p>
      </div>

      <Accordion type="single" collapsible className="space-y-4">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border border-gray-800 rounded-lg px-6 bg-gray-900/50">
            <AccordionTrigger className="text-white hover:text-neon-green transition">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-gray-300">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-12 p-6 border border-gray-800 rounded-lg bg-gray-900/50">
        <h3 className="text-xl font-semibold text-white mb-3">Still have questions?</h3>
        <p className="text-gray-300 mb-4">
          Can't find the answer you're looking for? Our customer support team is here to help.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-neon-green text-black font-semibold rounded-lg hover:bg-neon-green/90 transition text-center"
          >
            Contact Support
          </a>
          <a
            href="tel:5551234567"
            className="inline-block px-6 py-3 border border-neon-green text-neon-green font-semibold rounded-lg hover:bg-neon-green/10 transition text-center"
          >
            Call (555) 123-4567
          </a>
        </div>
      </div>
    </div>
  )
}
