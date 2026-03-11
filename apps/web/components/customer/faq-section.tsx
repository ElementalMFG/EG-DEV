'use client'

/**
 * FAQ Section Component
 * PHASE4.8: Searchable FAQ with expandable Q&A
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, ChevronDown, ChevronUp } from 'lucide-react'

export interface FAQItem {
  id: string
  question: string
  answer: string
  category: 'orders' | 'rentals' | 'equipment' | 'billing' | 'account' | 'other'
}

interface FAQSectionProps {
  faqs?: FAQItem[]
}

const mockFAQs: FAQItem[] = [
  {
    id: 'faq1',
    question: 'How do I track my order?',
    answer: 'You can track your order by visiting the Orders page in your customer portal. Each order shows its current status, and if shipped, includes tracking information from the carrier. You will also receive email notifications when your order status changes.',
    category: 'orders'
  },
  {
    id: 'faq2',
    question: 'What is your rental return policy?',
    answer: 'All rental equipment must be returned by the agreed-upon return date. Late returns may incur additional fees. Equipment should be returned in the same condition as received, normal wear and tear excepted. Please inspect equipment upon pickup and report any issues immediately.',
    category: 'rentals'
  },
  {
    id: 'faq3',
    question: 'Can I extend my rental period?',
    answer: 'Yes! You can request a rental extension through your Rentals page if the equipment is available. Extension requests should be submitted at least 48 hours before your original return date. Additional charges will apply based on the extended rental period.',
    category: 'rentals'
  },
  {
    id: 'faq4',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover) and debit cards through our secure Stripe payment processing. For larger orders, we also offer Net 30 payment terms for qualified businesses.',
    category: 'billing'
  },
  {
    id: 'faq5',
    question: 'How do I request a quote?',
    answer: 'Navigate to the Quotes page and click "Request Quote". Fill out the form with your event details, equipment needs, and date range. Our team will review your request and provide a detailed quote within 24 hours.',
    category: 'orders'
  },
  {
    id: 'faq6',
    question: 'What if equipment arrives damaged?',
    answer: 'If equipment arrives damaged, please do not use it and contact us immediately. Take photos of the damage and the packaging. We will arrange for a replacement at no additional charge and handle the return of the damaged equipment.',
    category: 'equipment'
  },
  {
    id: 'faq7',
    question: 'Do you offer delivery and setup services?',
    answer: 'Yes! We offer delivery, setup, and teardown services for most orders. Delivery is free for orders over $500 within our service area. For event production packages, our technicians can handle complete setup and provide on-site support.',
    category: 'equipment'
  },
  {
    id: 'faq8',
    question: 'How do I upgrade my customer tier?',
    answer: 'Customer tiers are automatically upgraded based on your lifetime spend. Basic tier requires no minimum, Pro tier starts at $5,000 lifetime spend, and Premium tier starts at $25,000. Each tier offers increased discounts and benefits.',
    category: 'account'
  },
  {
    id: 'faq9',
    question: 'What is your cancellation policy?',
    answer: 'Orders can be cancelled for a full refund up to 48 hours after placement if not yet shipped. Rental reservations can be cancelled with a full refund if done 30+ days before the rental date. Cancellations 14-29 days before receive a 50% refund. No refunds for cancellations less than 14 days before rental date.',
    category: 'billing'
  },
  {
    id: 'faq10',
    question: 'How do I delete my account?',
    answer: 'You can delete your account from Settings > Danger Zone. Please note that account deletion is permanent and will remove all your data including order history, saved payment methods, and preferences. Make sure to download any data you need before deletion.',
    category: 'account'
  }
]

export function FAQSection({ faqs = mockFAQs }: FAQSectionProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'orders', label: 'Orders' },
    { value: 'rentals', label: 'Rentals' },
    { value: 'equipment', label: 'Equipment' },
    { value: 'billing', label: 'Billing' },
    { value: 'account', label: 'Account' }
  ]

  const getCategoryColor = (category: FAQItem['category']) => {
    const colors = {
      orders: 'bg-neon-green/20 text-neon-green border-neon-green/50',
      rentals: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50',
      equipment: 'bg-neon-purple/20 text-neon-purple border-neon-purple/50',
      billing: 'bg-neon-orange/20 text-neon-orange border-neon-orange/50',
      account: 'bg-neon-blue/20 text-neon-blue border-neon-blue/50',
      other: 'bg-gray-500/20 text-gray-400 border-gray-500/50'
    }
    return colors[category]
  }

  const getCategoryLabel = (category: FAQItem['category']) => {
    return category.charAt(0).toUpperCase() + category.slice(1)
  }

  // Filter FAQs
  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <Card className="border-neon-cyan/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="w-5 h-5 text-neon-cyan" />
          Frequently Asked Questions
        </CardTitle>
        <CardDescription>
          Search our FAQ or browse by category
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === cat.value
                  ? 'bg-neon-cyan/20 text-neon-cyan border-2 border-neon-cyan/50'
                  : 'bg-gray-800 text-muted-foreground border-2 border-gray-800 hover:border-gray-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results Count */}
        {searchQuery && (
          <div className="text-sm text-muted-foreground">
            Found {filteredFAQs.length} result{filteredFAQs.length !== 1 ? 's' : ''}
          </div>
        )}

        {/* FAQ List */}
        <div className="space-y-3">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-400 mb-2">
                No FAQs Found
              </h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search or browse a different category
              </p>
            </div>
          ) : (
            filteredFAQs.map((faq) => {
              const isExpanded = expandedId === faq.id
              return (
                <div
                  key={faq.id}
                  className="border border-gray-800 rounded-lg bg-black/20 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : faq.id)}
                    className="w-full p-4 flex items-start justify-between gap-4 text-left hover:bg-black/40 transition-colors"
                  >
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold">{faq.question}</h3>
                        <Badge
                          variant="outline"
                          className={getCategoryColor(faq.category)}
                        >
                          {getCategoryLabel(faq.category)}
                        </Badge>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-neon-cyan flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="p-4 pt-0 border-t border-gray-800">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>

        {/* Still Need Help */}
        <div className="pt-6 border-t border-gray-800">
          <p className="text-sm text-muted-foreground text-center">
            Can't find what you're looking for?{' '}
            <button className="text-neon-cyan hover:underline">
              Submit a support ticket
            </button>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
