'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Search,
  BookOpen,
  Video,
  FileText,
  Wrench,
  CreditCard,
  Truck,
  Package,
  MessageCircle,
  Phone,
  Mail,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'

const HELP_CATEGORIES = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    description: 'New to EG Sound & Lighting? Start here',
    icon: BookOpen,
    color: 'neon-green',
    articles: 5
  },
  {
    id: 'equipment',
    title: 'Equipment Guides',
    description: 'Setup and usage instructions',
    icon: Wrench,
    color: 'neon-cyan',
    articles: 12
  },
  {
    id: 'rentals',
    title: 'Rentals & Returns',
    description: 'Rental policies and procedures',
    icon: Package,
    color: 'neon-purple',
    articles: 8
  },
  {
    id: 'shipping',
    title: 'Shipping & Delivery',
    description: 'Delivery options and tracking',
    icon: Truck,
    color: 'neon-orange',
    articles: 6
  },
  {
    id: 'billing',
    title: 'Billing & Payments',
    description: 'Payment methods and invoices',
    icon: CreditCard,
    color: 'neon-pink',
    articles: 7
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    description: 'Common issues and solutions',
    icon: FileText,
    color: 'neon-blue',
    articles: 15
  }
]

const POPULAR_ARTICLES = [
  { id: '1', title: 'How to book equipment for an event', category: 'Rentals', views: 1250 },
  { id: '2', title: 'Understanding rental pricing and duration', category: 'Billing', views: 980 },
  { id: '3', title: 'Setting up PA systems for outdoor events', category: 'Equipment', views: 875 },
  { id: '4', title: 'Return policy and late fees', category: 'Rentals', views: 720 },
  { id: '5', title: 'White glove delivery service explained', category: 'Shipping', views: 650 }
]

const VIDEO_TUTORIALS = [
  { id: '1', title: 'Complete PA System Setup', duration: '12:34' },
  { id: '2', title: 'DMX Lighting Control Basics', duration: '8:45' },
  { id: '3', title: 'Wireless Microphone Setup', duration: '6:22' }
]

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="min-h-screen bg-mesh-dark py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-4">
            How can we help you?
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Search our knowledge base or browse categories to find answers
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for help articles..."
              className="pl-12 h-14 text-lg border-2 border-neon-cyan/30 focus:border-neon-cyan"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Help Categories */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HELP_CATEGORIES.map((category) => {
              const Icon = category.icon
              return (
                <Card
                  key={category.id}
                  className="border-2 border-gray-800 hover:border-neon-cyan/50 transition-all cursor-pointer group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-full bg-${category.color}/10 flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`h-6 w-6 text-${category.color}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1 group-hover:text-neon-cyan transition-colors">
                          {category.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {category.description}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {category.articles} articles
                        </Badge>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Popular Articles */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-6">Popular Articles</h2>
            <div className="space-y-3">
              {POPULAR_ARTICLES.map((article) => (
                <Card
                  key={article.id}
                  className="border-2 border-gray-800 hover:border-neon-green/50 transition-all cursor-pointer group"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold group-hover:text-neon-green transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {article.category} • {article.views} views
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Video Tutorials</h2>
            <div className="space-y-3">
              {VIDEO_TUTORIALS.map((video) => (
                <Card
                  key={video.id}
                  className="border-2 border-gray-800 hover:border-neon-purple/50 transition-all cursor-pointer group"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded bg-neon-purple/10 flex items-center justify-center flex-shrink-0">
                        <Video className="h-6 w-6 text-neon-purple" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold group-hover:text-neon-purple transition-colors">
                          {video.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {video.duration}
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Support */}
        <Card className="border-2 border-neon-orange/30 bg-gradient-to-r from-neon-orange/10 to-transparent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-6 w-6 text-neon-orange" />
              Still need help?
            </CardTitle>
            <CardDescription>
              Can't find what you're looking for? Our support team is here to help
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/customer/support" className="flex-1">
                <Button className="w-full bg-neon-orange hover:bg-neon-orange/90 text-black">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Submit a Ticket
                </Button>
              </Link>
              <Button variant="outline" className="flex-1 border-neon-cyan/30 hover:border-neon-cyan">
                <Phone className="h-4 w-4 mr-2" />
                Call Support
              </Button>
              <Button variant="outline" className="flex-1 border-neon-cyan/30 hover:border-neon-cyan">
                <Mail className="h-4 w-4 mr-2" />
                Email Us
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
