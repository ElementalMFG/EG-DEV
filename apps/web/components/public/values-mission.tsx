'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Target,
  Heart,
  Shield,
  Users,
  Zap,
  Award,
  TrendingUp,
  CheckCircle,
  Star,
  Lightbulb
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface Value {
  title: string
  description: string
  icon: any
  color: string
  examples: string[]
}

const CORE_VALUES: Value[] = [
  {
    title: 'Professional Excellence',
    description: 'We bring touring-level expertise to every project, treating a 100-person wedding with the same professional standard as a 5,000-person festival.',
    icon: Award,
    color: 'neon-green',
    examples: [
      'Industry-standard equipment and practices',
      'Certified technicians and engineers',
      'Comprehensive backup systems',
      'Detailed technical documentation'
    ]
  },
  {
    title: 'Client Partnership',
    description: 'We\'re not just vendors—we\'re partners invested in your success. We take time to understand your vision and create solutions that work for you.',
    icon: Heart,
    color: 'neon-pink',
    examples: [
      'Consultative approach to every project',
      'Clear, jargon-free communication',
      'Transparent pricing with no surprises',
      'Long-term relationship focus'
    ]
  },
  {
    title: 'Reliability & Consistency',
    description: 'Your event doesn\'t get a second chance. Our systems, processes, and team ensure consistent, dependable results every time.',
    icon: Shield,
    color: 'neon-cyan',
    examples: [
      'Redundant systems for critical events',
      'Comprehensive pre-event testing',
      'Experienced crew on every project',
      '99.2% on-time project delivery'
    ]
  },
  {
    title: 'Continuous Innovation',
    description: 'We stay current with industry technology and techniques, investing in training and equipment that keeps us at the forefront.',
    icon: Lightbulb,
    color: 'neon-orange',
    examples: [
      'Regular equipment upgrades',
      'Ongoing team training',
      'Early adoption of proven technology',
      'Industry conference attendance'
    ]
  },
  {
    title: 'Integrity & Honesty',
    description: 'We tell you what you need, not what we want to sell. If we\'re not the right fit or solution, we\'ll tell you honestly.',
    icon: Star,
    color: 'neon-purple',
    examples: [
      'Honest capability assessment',
      'Transparent pricing structure',
      'Clear scope documentation',
      'Admit mistakes and fix them quickly'
    ]
  },
  {
    title: 'Team Excellence',
    description: 'We invest in our team through competitive wages, ongoing training, and career development because great people deliver great results.',
    icon: Users,
    color: 'neon-green',
    examples: [
      'Competitive compensation',
      'Professional development opportunities',
      'Safe working environment',
      'Recognition and advancement paths'
    ]
  }
]

export function ValuesMission() {
  return (
    <div className="space-y-12">
      {/* Mission Statement */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="border-2 border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/10 to-transparent">
          <CardContent className="p-12">
            <div className="text-center space-y-6">
              <Target className="h-16 w-16 text-neon-cyan mx-auto" />
              <div>
                <Badge className="bg-neon-cyan text-black mb-4">Our Mission</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Making Professional Production Accessible
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  We exist to bring professional-grade audiovisual production to events of all sizes,
                  proving that exceptional quality isn't reserved for massive budgets. By combining
                  touring-level expertise with a client-focused approach, we help our clients create
                  memorable experiences that exceed expectations.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Vision Statement */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <Card className="border-2 border-neon-purple/30 bg-gradient-to-br from-neon-purple/10 to-transparent">
          <CardContent className="p-12">
            <div className="text-center space-y-6">
              <TrendingUp className="h-16 w-16 text-neon-purple mx-auto" />
              <div>
                <Badge className="bg-neon-purple text-black mb-4">Our Vision</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Setting the Regional Standard
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  To be the first choice for event production throughout the region, known for
                  bringing touring-quality results to every project. We're building a company where
                  professionals want to work, clients trust completely, and every event becomes a
                  showcase for what's possible when expertise meets dedication.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Core Values */}
      <div>
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Core Values</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles that guide every decision and action we take
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {CORE_VALUES.map((value, index) => {
            const Icon = value.icon

            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={cn('border-2 h-full', `border-${value.color}/30 hover:border-${value.color}/60 transition-all duration-300`)}>
                  <CardContent className="p-6 space-y-4">
                    <div className={cn('w-16 h-16 rounded-full flex items-center justify-center', `bg-${value.color}/10`)}>
                      <Icon className={cn('h-8 w-8', `text-${value.color}`)} />
                    </div>
                    <div>
                      <h3 className={cn('text-xl font-bold mb-2', `text-${value.color}`)}>{value.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white mb-2">In Practice:</h4>
                      <ul className="space-y-2">
                        {value.examples.map((example, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs">
                            <CheckCircle className={cn('h-3 w-3 flex-shrink-0 mt-0.5', `text-${value.color}`)} />
                            <span className="text-muted-foreground">{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Our Promise */}
      <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
        <CardContent className="p-12">
          <div className="text-center space-y-8">
            <div>
              <Shield className="h-16 w-16 text-neon-green mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Promise to You</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 text-left">
              {[
                {
                  title: 'Professional Results',
                  description: 'Touring-quality production regardless of event size or budget',
                  icon: Award,
                  color: 'neon-green'
                },
                {
                  title: 'Clear Communication',
                  description: 'No jargon, no surprises, just honest conversations about your needs',
                  icon: Users,
                  color: 'neon-cyan'
                },
                {
                  title: 'Reliable Delivery',
                  description: 'On time, on budget, with backup systems for critical events',
                  icon: Shield,
                  color: 'neon-purple'
                },
                {
                  title: 'Partnership Approach',
                  description: 'We succeed when you succeed—invested in your long-term goals',
                  icon: Heart,
                  color: 'neon-pink'
                }
              ].map((promise, idx) => {
                const Icon = promise.icon

                return (
                  <div key={idx} className="space-y-3">
                    <div className={cn('w-12 h-12 rounded-full flex items-center justify-center', `bg-${promise.color}/10`)}>
                      <Icon className={cn('h-6 w-6', `text-${promise.color}`)} />
                    </div>
                    <h3 className="text-lg font-bold text-white">{promise.title}</h3>
                    <p className="text-sm text-muted-foreground">{promise.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What This Means for You */}
      <Card className="border-2 border-neon-orange/30 bg-gradient-to-br from-neon-orange/10 to-transparent">
        <CardContent className="p-12">
          <div className="space-y-8">
            <div className="text-center">
              <Zap className="h-16 w-16 text-neon-orange mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What This Means for You</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our values translate into tangible benefits for every client we serve
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: 'Before You Book',
                  points: [
                    'Honest assessment of whether we\'re the right fit',
                    'Clear pricing with detailed scope of work',
                    'Professional consultation about your specific needs',
                    'References and portfolio examples relevant to your event'
                  ]
                },
                {
                  title: 'During Planning',
                  points: [
                    'Detailed technical planning and system design',
                    'Clear timeline and milestone communication',
                    'Proactive problem identification and solutions',
                    'Accessible team for questions and changes'
                  ]
                },
                {
                  title: 'Event Day',
                  points: [
                    'Professional crew arriving on time and prepared',
                    'Backup systems for critical elements',
                    'Calm, capable problem-solving under pressure',
                    'Focus on your event success, not our ego'
                  ]
                },
                {
                  title: 'After Your Event',
                  points: [
                    'Follow-up to ensure complete satisfaction',
                    'Documentation and recordings if requested',
                    'Honest feedback about what worked and what didn\'t',
                    'Ongoing relationship for future events'
                  ]
                }
              ].map((stage, idx) => (
                <div key={idx} className="p-6 rounded-lg border border-gray-800 bg-gray-900 space-y-4">
                  <h3 className="text-xl font-bold text-neon-orange">{stage.title}</h3>
                  <ul className="space-y-2">
                    {stage.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-neon-orange flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results That Prove It */}
      <Card className="border-2 border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/5 to-transparent">
        <CardContent className="p-8">
          <div className="text-center space-y-6">
            <Star className="h-12 w-12 text-neon-cyan mx-auto" />
            <h3 className="text-2xl font-bold text-white">Results That Prove Our Values</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our values aren't just words—they're reflected in measurable outcomes
            </p>
            <div className="grid gap-6 md:grid-cols-4 pt-4">
              {[
                { label: 'Client Satisfaction', value: '98%', color: 'neon-green' },
                { label: 'Repeat Clients', value: '85%', color: 'neon-cyan' },
                { label: 'On-Time Delivery', value: '99.2%', color: 'neon-purple' },
                { label: 'Avg. Client Tenure', value: '3.5 yrs', color: 'neon-orange' }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className={cn('text-4xl font-bold mb-2', `text-${stat.color}`)}>{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
