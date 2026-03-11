'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

interface FAQ {
  question: string
  answer: string
  category: 'general' | 'pricing' | 'booking' | 'equipment' | 'installation'
}

const FAQS: FAQ[] = [
  {
    question: 'How far in advance should I book?',
    answer: 'For weddings and major events, we recommend booking 6-12 months in advance, especially for peak season (May-October). Corporate events and smaller productions can often be accommodated with 4-8 weeks notice. Rush bookings may be available—contact us to check availability.',
    category: 'booking'
  },
  {
    question: 'Do you provide services outside your local area?',
    answer: 'Yes! We regularly service events within a 200-mile radius and have experience with regional touring. Travel fees may apply for events outside our standard service area. Contact us with your location for specific details.',
    category: 'general'
  },
  {
    question: 'What\'s included in your pricing?',
    answer: 'Our quotes include equipment rental, delivery, setup, technical operation during your event, and teardown. We provide detailed itemized quotes so you know exactly what you\'re getting. Additional services like advance site visits, extended crew time, or special requests can be added as needed.',
    category: 'pricing'
  },
  {
    question: 'Can I rent equipment without technical staff?',
    answer: 'Yes, for clients with technical expertise, we offer dry hire (equipment only). However, for most events we recommend our full-service packages where our certified technicians handle setup and operation, ensuring everything works perfectly.',
    category: 'equipment'
  },
  {
    question: 'What happens if equipment fails during my event?',
    answer: 'We include redundant backup systems for all critical equipment. In 15 years and 850+ events, we\'ve maintained 100% uptime on critical systems. Our on-site technicians are trained to solve problems quickly, and we have additional equipment on standby for immediate replacement if needed.',
    category: 'general'
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes! For events over $10,000, we offer payment plans with 50% deposit and balance due 7 days before the event. For permanent installations, we can arrange monthly payment terms. We accept all major credit cards, checks, and bank transfers.',
    category: 'pricing'
  },
  {
    question: 'Can you work with my venue\'s house system?',
    answer: 'Absolutely. We regularly integrate with existing venue systems and work within venue restrictions. Our team can assess your venue\'s capabilities during a site visit and recommend the best approach—whether that\'s using house systems, bringing supplemental equipment, or a complete independent setup.',
    category: 'equipment'
  },
  {
    question: 'What\'s your cancellation policy?',
    answer: 'Cancellations more than 90 days before your event receive a full refund minus processing fees. 60-90 days: 50% refund. 30-60 days: 25% refund. Less than 30 days: deposit is non-refundable. We understand circumstances change and work with clients to reschedule when possible.',
    category: 'booking'
  },
  {
    question: 'Do you provide DJ services?',
    answer: 'Yes! We have professional DJ services available for weddings, corporate events, and private parties. Our DJs work seamlessly with our production team and can handle everything from background music to full dance party entertainment.',
    category: 'general'
  },
  {
    question: 'How long do permanent installations take?',
    answer: 'Installation timelines vary by scope. A basic audio system might take 2-3 days, while a comprehensive worship center with audio, video, and lighting could take 2-3 weeks. We provide detailed project timelines during the design phase and work to minimize disruption to your operations.',
    category: 'installation'
  },
  {
    question: 'Do you offer free consultations?',
    answer: 'Yes! We offer free initial consultations where we discuss your needs, vision, and budget. For complex projects, we may recommend a paid site survey where we assess your space in detail and provide technical recommendations—this fee is credited toward your project if you book with us.',
    category: 'general'
  },
  {
    question: 'What brands of equipment do you use?',
    answer: 'We use industry-leading brands like L-Acoustics, Yamaha, Shure, Martin, Chauvet Professional, QSC, and ETC. We\'re premier partners with several manufacturers, ensuring we have access to the latest technology and direct technical support. All equipment is professionally maintained and regularly updated.',
    category: 'equipment'
  }
]

const CATEGORIES = [
  { value: 'all', label: 'All Questions' },
  { value: 'general', label: 'General' },
  { value: 'pricing', label: 'Pricing' },
  { value: 'booking', label: 'Booking' },
  { value: 'equipment', label: 'Equipment' },
  { value: 'installation', label: 'Installation' }
]

export function ContactFAQ() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const filteredFAQs = activeCategory === 'all'
    ? FAQS
    : FAQS.filter(faq => faq.category === activeCategory)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <HelpCircle className="h-12 w-12 text-neon-cyan mx-auto" />
        <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked Questions</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Quick answers to common questions. Can't find what you're looking for? Contact us directly.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {CATEGORIES.map(category => (
          <Badge
            key={category.value}
            variant={activeCategory === category.value ? 'default' : 'outline'}
            className={cn(
              'cursor-pointer transition-all duration-300',
              activeCategory === category.value
                ? 'bg-neon-cyan text-black'
                : 'hover:border-neon-cyan/50'
            )}
            onClick={() => setActiveCategory(category.value)}
          >
            {category.label}
          </Badge>
        ))}
      </div>

      {/* FAQ List */}
      <div className="space-y-3">
        {filteredFAQs.map((faq, index) => {
          const isOpen = openIndex === index

          return (
            <Card
              key={index}
              className={cn(
                'border-2 transition-all duration-300',
                isOpen ? 'border-neon-cyan/50 bg-neon-cyan/5' : 'border-gray-800 hover:border-gray-700'
              )}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full text-left"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className={cn(
                      'text-lg font-semibold pr-8 transition-colors',
                      isOpen ? 'text-neon-cyan' : 'text-white'
                    )}>
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 flex-shrink-0 transition-all duration-300',
                        isOpen ? 'rotate-180 text-neon-cyan' : 'text-muted-foreground'
                      )}
                    />
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-muted-foreground mt-4 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </button>
            </Card>
          )
        })}
      </div>

      {/* Still Have Questions CTA */}
      <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
        <CardContent className="p-8 text-center space-y-4">
          <h3 className="text-xl font-bold text-white">Still Have Questions?</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            We're here to help! Reach out directly and we'll provide personalized answers to your specific questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <a href="tel:+15551234567">
              <Badge className="bg-neon-green text-black cursor-pointer hover:bg-neon-green/90 px-6 py-2">
                Call (555) 123-4567
              </Badge>
            </a>
            <a href="mailto:info@egsoundlighting.com">
              <Badge variant="outline" className="cursor-pointer hover:border-neon-cyan/50 px-6 py-2">
                Email Us
              </Badge>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
