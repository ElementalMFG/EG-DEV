'use client'

/**
 * Lead Qualification Dialog
 *
 * AI-powered lead qualification with BANT scoring
 * Implements autonomous lead scoring as specified in Crytical-Agentic-dev-info.md
 *
 * Features:
 * - BANT (Budget, Authority, Need, Timeline) analysis
 * - Lead scoring (0-100) with grade assignment
 * - Automatic sales rep assignment
 * - Follow-up sequence generation
 * - Conversion probability prediction
 */

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Brain,
  User,
  Building2,
  Mail,
  Phone,
  Calendar,
  Users,
  DollarSign,
  Zap,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'

interface LeadQualificationResult {
  workflowId: string
  leadId: string
  qualificationDate: Date
  score: number
  grade: 'A' | 'B' | 'C' | 'D' | 'F'
  status: 'qualified' | 'nurture' | 'disqualified'
  classification: {
    temperature: 'hot' | 'warm' | 'cold'
    priority: 'critical' | 'high' | 'medium' | 'low'
    segment: 'enterprise' | 'mid_market' | 'small_business' | 'individual'
  }
  bant: {
    budget: { score: number; assessment: string; estimated?: number }
    authority: { score: number; assessment: string; decisionMaker: boolean }
    need: { score: number; assessment: string; urgency: string }
    timeline: { score: number; assessment: string; estimatedCloseDate?: Date }
  }
  predictions: {
    conversionProbability: number
    estimatedDealValue: number
    timeToConversion: number
  }
  recommendations: {
    assignedTo: string
    followUpSequence: Array<{
      step: number
      timing: string
      channel: string
      message: string
      objective: string
    }>
    nextBestAction: string
    suggestedOffer?: string
  }
}

interface Props {
  leadId?: string
  onQualificationComplete?: (result: LeadQualificationResult) => void
  trigger?: React.ReactNode
}

export function LeadQualificationDialog({ leadId, onQualificationComplete, trigger }: Props) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<LeadQualificationResult | null>(null)

  const [formData, setFormData] = useState({
    leadId: leadId || '',
    source: 'website_form',
    contactInfo: {
      name: '',
      email: '',
      phone: '',
      company: '',
      jobTitle: '',
    },
    inquiry: {
      eventType: 'corporate',
      eventDate: '',
      attendees: '',
      budget: '',
      equipmentNeeds: '',
      message: '',
      urgency: 'flexible',
    },
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/ai/lead-qualification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          inquiry: {
            ...formData.inquiry,
            attendees: parseInt(formData.inquiry.attendees) || undefined,
            budget: parseFloat(formData.inquiry.budget) || undefined,
            equipmentNeeds: formData.inquiry.equipmentNeeds.split(',').map(s => s.trim()).filter(Boolean),
          },
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to qualify lead')
      }

      const data = await response.json()
      setResult(data.qualification)

      toast.success('Lead qualified successfully', {
        description: `Score: ${data.qualification.score} (Grade ${data.qualification.grade})`,
      })

      if (onQualificationComplete) {
        onQualificationComplete(data.qualification)
      }

    } catch (error) {
      console.error('Qualification error:', error)
      toast.error('Failed to qualify lead', {
        description: 'Please try again or contact support',
      })
    } finally {
      setLoading(false)
    }
  }

  const getGradeColor = (grade: string) => {
    const colors: Record<string, string> = {
      A: 'bg-green-500/10 text-green-500 border-green-500/20',
      B: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      C: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      D: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
      F: 'bg-red-500/10 text-red-500 border-red-500/20',
    }
    return colors[grade] || colors.C
  }

  const getTemperatureIcon = (temp: string) => {
    if (temp === 'hot') return '🔥'
    if (temp === 'warm') return '☀️'
    return '❄️'
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button>
            <Brain className="mr-2 h-4 w-4" />
            Qualify Lead
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI Lead Qualification
          </DialogTitle>
          <DialogDescription>
            Use AI to analyze and score leads with BANT methodology
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Contact Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.contactInfo.name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contactInfo: { ...formData.contactInfo, name: e.target.value },
                        })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.contactInfo.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contactInfo: { ...formData.contactInfo, email: e.target.value },
                        })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.contactInfo.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contactInfo: { ...formData.contactInfo, phone: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      value={formData.contactInfo.company}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contactInfo: { ...formData.contactInfo, company: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Inquiry Details */}
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Event Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="eventType">Event Type *</Label>
                    <Select
                      value={formData.inquiry.eventType}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          inquiry: { ...formData.inquiry, eventType: value as any },
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="corporate">Corporate</SelectItem>
                        <SelectItem value="wedding">Wedding</SelectItem>
                        <SelectItem value="concert">Concert</SelectItem>
                        <SelectItem value="conference">Conference</SelectItem>
                        <SelectItem value="festival">Festival</SelectItem>
                        <SelectItem value="private_party">Private Party</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="attendees">Expected Attendees</Label>
                    <Input
                      id="attendees"
                      type="number"
                      value={formData.inquiry.attendees}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          inquiry: { ...formData.inquiry, attendees: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget (USD)</Label>
                    <Input
                      id="budget"
                      type="number"
                      value={formData.inquiry.budget}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          inquiry: { ...formData.inquiry, budget: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="urgency">Urgency</Label>
                    <Select
                      value={formData.inquiry.urgency}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          inquiry: { ...formData.inquiry, urgency: value as any },
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate</SelectItem>
                        <SelectItem value="within_week">Within a Week</SelectItem>
                        <SelectItem value="within_month">Within a Month</SelectItem>
                        <SelectItem value="planning">Planning Phase</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="equipmentNeeds">Equipment Needs (comma-separated)</Label>
                  <Input
                    id="equipmentNeeds"
                    placeholder="e.g., sound system, lighting, stage"
                    value={formData.inquiry.equipmentNeeds}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        inquiry: { ...formData.inquiry, equipmentNeeds: e.target.value },
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Notes *</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    value={formData.inquiry.message}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        inquiry: { ...formData.inquiry, message: e.target.value },
                      })
                    }
                    required
                  />
                </div>
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Brain className="mr-2 h-4 w-4 animate-pulse" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-4 w-4" />
                      Qualify Lead
                    </>
                  )}
                </Button>
              </DialogFooter>
            </motion.form>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Score Overview */}
              <Card className={`border-2 ${getGradeColor(result.grade)}`}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Qualification Results</span>
                    <Badge className={`text-2xl px-4 py-2 ${getGradeColor(result.grade)}`}>
                      Grade {result.grade}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    {getTemperatureIcon(result.classification.temperature)}{' '}
                    {result.classification.temperature.toUpperCase()} lead •{' '}
                    {result.classification.priority.toUpperCase()} priority •{' '}
                    {result.classification.segment.replace('_', ' ')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-4xl font-bold">{result.score}</div>
                      <p className="text-sm text-muted-foreground">Overall Score</p>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={result.status === 'qualified' ? 'default' : 'secondary'}
                        className="text-lg px-3 py-1"
                      >
                        {result.status === 'qualified' && <CheckCircle2 className="mr-1 h-4 w-4" />}
                        {result.status === 'nurture' && <Clock className="mr-1 h-4 w-4" />}
                        {result.status === 'disqualified' && <AlertCircle className="mr-1 h-4 w-4" />}
                        {result.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* BANT Analysis */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Budget</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{result.bant.budget.score}/100</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {result.bant.budget.assessment}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Authority</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{result.bant.authority.score}/100</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {result.bant.authority.decisionMaker ? '✓ Decision maker' : 'Influencer'}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Need</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{result.bant.need.score}/100</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {result.bant.need.urgency}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{result.bant.timeline.score}/100</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {result.bant.timeline.assessment}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Predictions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Predictions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Conversion Probability</span>
                    <span className="font-semibold">
                      {(result.predictions.conversionProbability * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Estimated Deal Value</span>
                    <span className="font-semibold">
                      ${result.predictions.estimatedDealValue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Time to Conversion</span>
                    <span className="font-semibold">{result.predictions.timeToConversion} days</span>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    Recommended Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <span className="text-sm font-medium">Assigned To:</span>
                    <p className="text-sm text-muted-foreground">{result.recommendations.assignedTo}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Next Best Action:</span>
                    <p className="text-sm text-muted-foreground">{result.recommendations.nextBestAction}</p>
                  </div>
                  {result.recommendations.suggestedOffer && (
                    <div>
                      <span className="text-sm font-medium">Suggested Offer:</span>
                      <p className="text-sm text-green-600">{result.recommendations.suggestedOffer}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <DialogFooter>
                <Button onClick={() => setOpen(false)}>Close</Button>
              </DialogFooter>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}

export default LeadQualificationDialog
