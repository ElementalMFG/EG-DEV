'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Calendar,
  Award,
  TrendingUp
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* Primary Contact Card */}
      <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
        <CardContent className="p-6 space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Get In Touch</h3>
            <p className="text-muted-foreground">
              We're here to help with your event or installation needs
            </p>
          </div>

          <div className="space-y-4">
            {/* Phone */}
            <a
              href="tel:+15551234567"
              className="flex items-start gap-4 p-4 rounded-lg border border-gray-800 hover:border-neon-green/50 bg-gray-900 hover:bg-neon-green/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-neon-green/10 flex items-center justify-center flex-shrink-0 group-hover:bg-neon-green/20 transition-colors">
                <Phone className="h-6 w-6 text-neon-green" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-muted-foreground mb-1">Call Us</div>
                <div className="text-lg font-semibold text-white">(555) 123-4567</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Mon-Fri: 9am-6pm | Sat: 10am-4pm
                </div>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:info@egsoundlighting.com"
              className="flex items-start gap-4 p-4 rounded-lg border border-gray-800 hover:border-neon-cyan/50 bg-gray-900 hover:bg-neon-cyan/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-neon-cyan/10 flex items-center justify-center flex-shrink-0 group-hover:bg-neon-cyan/20 transition-colors">
                <Mail className="h-6 w-6 text-neon-cyan" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-muted-foreground mb-1">Email Us</div>
                <div className="text-lg font-semibold text-white break-all">info@egsoundlighting.com</div>
                <div className="text-xs text-muted-foreground mt-1">
                  We respond within 24 hours
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-start gap-4 p-4 rounded-lg border border-gray-800 bg-gray-900">
              <div className="w-12 h-12 rounded-full bg-neon-purple/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="h-6 w-6 text-neon-purple" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-muted-foreground mb-1">Visit Our Warehouse</div>
                <div className="text-lg font-semibold text-white">
                  123 Production Way
                </div>
                <div className="text-sm text-white">
                  Suite 200, Your City, ST 12345
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  By appointment only
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Business Hours */}
      <Card className="border-2 border-gray-800">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="h-5 w-5 text-neon-orange" />
            <h3 className="text-lg font-bold text-white">Business Hours</h3>
          </div>
          <div className="space-y-2">
            {[
              { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
              { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
              { day: 'Sunday', hours: 'By Appointment' },
              { day: 'After Hours', hours: 'Emergency support available' }
            ].map((schedule, idx) => (
              <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-800 last:border-0">
                <span className="text-sm text-muted-foreground">{schedule.day}</span>
                <span className="text-sm font-medium text-white">{schedule.hours}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="border-2 border-gray-800">
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-bold text-white">Quick Actions</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start" size="lg">
              <Calendar className="h-5 w-5 mr-3" />
              Schedule Free Consultation
            </Button>
            <Button variant="outline" className="w-full justify-start" size="lg">
              <MessageCircle className="h-5 w-5 mr-3" />
              Request Quote
            </Button>
            <Button variant="outline" className="w-full justify-start" size="lg">
              <Award className="h-5 w-5 mr-3" />
              View Equipment Inventory
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Response Time Stats */}
      <Card className="border-2 border-neon-green/20 bg-gradient-to-br from-neon-green/5 to-transparent">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="h-5 w-5 text-neon-green" />
            <h3 className="text-lg font-bold text-white">Our Response Commitment</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-lg border border-neon-green/20 bg-neon-green/5">
              <div className="text-2xl font-bold text-neon-green mb-1">&lt; 4h</div>
              <div className="text-xs text-muted-foreground">Avg Response Time</div>
            </div>
            <div className="text-center p-4 rounded-lg border border-neon-cyan/20 bg-neon-cyan/5">
              <div className="text-2xl font-bold text-neon-cyan mb-1">98%</div>
              <div className="text-xs text-muted-foreground">Same-Day Response</div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            Most inquiries receive a response within a few hours during business hours
          </p>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card className="border-2 border-neon-orange/30 bg-gradient-to-br from-neon-orange/10 to-transparent">
        <CardContent className="p-6">
          <div className="text-center space-y-3">
            <Phone className="h-8 w-8 text-neon-orange mx-auto" />
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Emergency Support</h3>
              <p className="text-sm text-muted-foreground">
                For existing events requiring urgent assistance
              </p>
            </div>
            <a
              href="tel:+15551234999"
              className="inline-block"
            >
              <Button size="lg" className="bg-neon-orange hover:bg-neon-orange/90 text-black">
                <Phone className="h-4 w-4 mr-2" />
                (555) 123-4999
              </Button>
            </a>
            <p className="text-xs text-muted-foreground">
              Available 24/7 for active event support
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Social Proof */}
      <Card className="border-2 border-gray-800">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <Badge className="bg-neon-green text-black">Trusted by 400+ Clients</Badge>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-neon-green mb-1">4.9</div>
                <div className="text-xs text-muted-foreground">Avg Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-neon-cyan mb-1">98%</div>
                <div className="text-xs text-muted-foreground">Satisfaction</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-neon-purple mb-1">85%</div>
                <div className="text-xs text-muted-foreground">Return Rate</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
