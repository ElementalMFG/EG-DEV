/**
 * EG Sound and Lighting - AI Capabilities Demo Component
 * Demonstrates all AI features available through Genkit MCP
 */

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  useLeadQualification,
  useContentGeneration,
  useCustomerSupport,
  useAIMetrics,
  useAICostMonitoring
} from '@/hooks/useAI'
import {
  Brain,
  MessageSquare,
  FileText,
  Users,
  TrendingUp,
  Zap,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react'

export function AIDemo() {
  const [activeTab, setActiveTab] = useState('lead-qualification')

  // Lead Qualification Demo State
  const [leadData, setLeadData] = useState({
    name: 'Sarah Johnson',
    email: 'sarah@eventplanners.com',
    company: 'Premier Event Solutions',
    message: 'Hi! We need professional sound and lighting for a corporate event next month. 500 attendees, indoor venue. Budget around $25,000. Can you help?',
    source: 'website',
    budget: 25000,
    timeline: 'within_month' as const,
    eventType: 'corporate'
  })

  // Content Generation Demo State
  const [contentData, setContentData] = useState({
    type: 'blog_post' as const,
    topic: 'Professional Audio Setup for Corporate Events',
    keywords: ['audio equipment', 'corporate events', 'sound system'],
    tone: 'professional' as const,
    length: 'medium' as const
  })

  // Customer Support Demo State
  const [supportData, setSupportData] = useState({
    customerEmail: 'customer@example.com',
    subject: 'Equipment Setup Issues',
    message: 'We are having trouble with the wireless microphone cutting out during our event. Can you help?',
    category: 'technical' as const,
    priority: 'high' as const
  })

  // Hooks
  const leadQualification = useLeadQualification()
  const contentGeneration = useContentGeneration()
  const customerSupport = useCustomerSupport()
  const aiMetrics = useAIMetrics('24h')
  const costMonitoring = useAICostMonitoring()

  const handleLeadQualification = () => {
    leadQualification.qualifyLead({
      leadId: 'demo-lead-001',
      leadData
    })
  }

  const handleContentGeneration = () => {
    contentGeneration.generateContent(contentData)
  }

  const handleCustomerSupport = () => {
    customerSupport.analyzeSupport(supportData)
  }

  return (
    <div className="min-h-screen bg-mesh-dark p-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-4">
            AI-Powered Business Intelligence
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the power of Google Genkit AI integration for automated lead qualification,
            content generation, and intelligent customer support.
          </p>
        </motion.div>

        {/* AI Status and Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-neon-green/30">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-neon-green" />
                <span className="text-sm font-medium">AI Status</span>
              </div>
              <p className="text-2xl font-bold text-neon-green">Operational</p>
            </CardContent>
          </Card>

          <Card className="border-neon-blue/30">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-neon-blue" />
                <span className="text-sm font-medium">Operations (24h)</span>
              </div>
              <p className="text-2xl font-bold text-neon-blue">
                {aiMetrics.data?.metrics?.totalOperations || 0}
              </p>
            </CardContent>
          </Card>

          <Card className="border-neon-purple/30">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-neon-purple" />
                <span className="text-sm font-medium">Cost (24h)</span>
              </div>
              <p className="text-2xl font-bold text-neon-purple">
                ${(aiMetrics.data?.metrics?.totalCostDollars || 0).toFixed(2)}
              </p>
            </CardContent>
          </Card>

          <Card className="border-neon-orange/30">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-neon-orange" />
                <span className="text-sm font-medium">Success Rate</span>
              </div>
              <p className="text-2xl font-bold text-neon-orange">
                {((aiMetrics.data?.metrics?.successRate || 0) * 100).toFixed(1)}%
              </p>
            </CardContent>
          </Card>
        </div>

        {/* AI Capabilities Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 bg-card border border-border">
            <TabsTrigger value="lead-qualification" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Lead Qualification
            </TabsTrigger>
            <TabsTrigger value="content-generation" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Content Generation
            </TabsTrigger>
            <TabsTrigger value="customer-support" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Customer Support
            </TabsTrigger>
          </TabsList>

          {/* Lead Qualification Tab */}
          <TabsContent value="lead-qualification" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Form */}
              <Card className="border-neon-green/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-neon-green" />
                    Lead Information
                  </CardTitle>
                  <CardDescription>
                    AI will analyze and score this lead based on business criteria
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Lead Name"
                      value={leadData.name}
                      onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                    />
                    <Input
                      placeholder="Email"
                      value={leadData.email}
                      onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                    />
                  </div>
                  <Input
                    placeholder="Company"
                    value={leadData.company}
                    onChange={(e) => setLeadData({ ...leadData, company: e.target.value })}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      type="number"
                      placeholder="Budget"
                      value={leadData.budget}
                      onChange={(e) => setLeadData({ ...leadData, budget: Number(e.target.value) })}
                    />
                    <Select value={leadData.timeline} onValueChange={(value: any) => setLeadData({ ...leadData, timeline: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate</SelectItem>
                        <SelectItem value="within_month">Within Month</SelectItem>
                        <SelectItem value="within_quarter">Within Quarter</SelectItem>
                        <SelectItem value="future">Future</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Textarea
                    placeholder="Lead message..."
                    value={leadData.message}
                    onChange={(e) => setLeadData({ ...leadData, message: e.target.value })}
                    rows={4}
                  />
                  <Button
                    onClick={handleLeadQualification}
                    disabled={leadQualification.isLoading}
                    className="w-full bg-gradient-neon text-black hover:opacity-90"
                  >
                    {leadQualification.isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing Lead...
                      </>
                    ) : (
                      'Qualify Lead with AI'
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Results */}
              <Card className="border-neon-blue/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-neon-blue" />
                    AI Analysis Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <AnimatePresence>
                    {leadQualification.data?.result ? (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Lead Score</span>
                          <Badge variant="outline" className="text-neon-green border-neon-green">
                            {leadQualification.data.result.score}/100
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Customer Tier</span>
                          <Badge variant="outline" className="text-neon-blue border-neon-blue">
                            {leadQualification.data.result.tier}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Priority</span>
                          <Badge variant="outline" className="text-neon-purple border-neon-purple">
                            {leadQualification.data.result.priorityLevel}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Estimated Value</span>
                          <span className="text-neon-yellow font-bold">
                            ${leadQualification.data.result.estimatedValue.toLocaleString()}
                          </span>
                        </div>

                        <div>
                          <span className="text-sm font-medium mb-2 block">AI Recommendations</span>
                          <div className="space-y-1">
                            {leadQualification.data.result.nextActions.map((action: string, index: number) => (
                              <div key={index} className="text-sm text-muted-foreground bg-muted p-2 rounded">
                                • {action}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="text-sm font-medium mb-2 block">Suggested Response</span>
                          <div className="text-sm bg-muted p-3 rounded max-h-32 overflow-y-auto">
                            {leadQualification.data.result.suggestedResponse}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  {leadQualification.error && (
                    <div className="flex items-center gap-2 text-red-400">
                      <AlertCircle className="h-4 w-4" />
                      <span className="text-sm">Error: {leadQualification.error.message}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Content Generation Tab */}
          <TabsContent value="content-generation" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Form */}
              <Card className="border-neon-purple/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-neon-purple" />
                    Content Parameters
                  </CardTitle>
                  <CardDescription>
                    Generate professional content for your audio/visual business
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Select value={contentData.type} onValueChange={(value: any) => setContentData({ ...contentData, type: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Content Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blog_post">Blog Post</SelectItem>
                      <SelectItem value="product_description">Product Description</SelectItem>
                      <SelectItem value="social_media">Social Media</SelectItem>
                      <SelectItem value="email_content">Email Content</SelectItem>
                      <SelectItem value="seo_copy">SEO Copy</SelectItem>
                    </SelectContent>
                  </Select>

                  <Input
                    placeholder="Content Topic"
                    value={contentData.topic}
                    onChange={(e) => setContentData({ ...contentData, topic: e.target.value })}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Select value={contentData.tone} onValueChange={(value: any) => setContentData({ ...contentData, tone: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Tone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="casual">Casual</SelectItem>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={contentData.length} onValueChange={(value: any) => setContentData({ ...contentData, length: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Length" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">Short</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="long">Long</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Input
                      placeholder="Keywords (comma separated)"
                      value={contentData.keywords.join(', ')}
                      onChange={(e) => setContentData({
                        ...contentData,
                        keywords: e.target.value.split(',').map(k => k.trim()).filter(k => k)
                      })}
                    />
                  </div>

                  <Button
                    onClick={handleContentGeneration}
                    disabled={contentGeneration.isLoading}
                    className="w-full bg-gradient-neon text-black hover:opacity-90"
                  >
                    {contentGeneration.isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating Content...
                      </>
                    ) : (
                      'Generate Content with AI'
                    )}
                  </Button>

                  {contentGeneration.generationProgress && (
                    <div className="text-sm text-muted-foreground">
                      {contentGeneration.generationProgress.stage}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Generated Content */}
              <Card className="border-neon-yellow/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-neon-yellow" />
                    Generated Content
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <AnimatePresence>
                    {contentGeneration.data?.result ? (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div>
                          <h3 className="font-semibold text-neon-yellow mb-2">
                            {contentGeneration.data.result.title}
                          </h3>
                          <div className="text-sm bg-muted p-3 rounded max-h-64 overflow-y-auto">
                            {contentGeneration.data.result.content}
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Read Time: {contentGeneration.data.result.estimatedReadTime} min</span>
                          <span>Keywords: {contentGeneration.data.result.seoKeywords.length}</span>
                        </div>

                        {contentGeneration.data.result.socialVariants && (
                          <div>
                            <span className="text-sm font-medium mb-2 block">Social Media Variants</span>
                            <div className="space-y-2">
                              {contentGeneration.data.result.socialVariants.map((variant, index) => (
                                <div key={index} className="text-xs bg-muted p-2 rounded">
                                  <strong className="capitalize">{variant.platform}:</strong> {variant.content}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Customer Support Tab */}
          <TabsContent value="customer-support" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Support Ticket Form */}
              <Card className="border-neon-orange/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-neon-orange" />
                    Support Ticket Analysis
                  </CardTitle>
                  <CardDescription>
                    AI will analyze and categorize customer support requests
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Customer Email"
                    value={supportData.customerEmail}
                    onChange={(e) => setSupportData({ ...supportData, customerEmail: e.target.value })}
                  />

                  <Input
                    placeholder="Subject"
                    value={supportData.subject}
                    onChange={(e) => setSupportData({ ...supportData, subject: e.target.value })}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Select value={supportData.category} onValueChange={(value: any) => setSupportData({ ...supportData, category: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="billing">Billing</SelectItem>
                        <SelectItem value="equipment">Equipment</SelectItem>
                        <SelectItem value="general">General</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={supportData.priority} onValueChange={(value: any) => setSupportData({ ...supportData, priority: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Textarea
                    placeholder="Customer message..."
                    value={supportData.message}
                    onChange={(e) => setSupportData({ ...supportData, message: e.target.value })}
                    rows={4}
                  />

                  <Button
                    onClick={handleCustomerSupport}
                    disabled={customerSupport.isLoading}
                    className="w-full bg-gradient-neon text-black hover:opacity-90"
                  >
                    {customerSupport.isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing Ticket...
                      </>
                    ) : (
                      'Analyze Support Request'
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Support Analysis Results */}
              <Card className="border-neon-red/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-neon-red" />
                    AI Support Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <AnimatePresence>
                    {customerSupport.data?.result ? (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-sm font-medium">Category</span>
                            <Badge variant="outline" className="ml-2 text-neon-blue border-neon-blue">
                              {customerSupport.data.result.category}
                            </Badge>
                          </div>
                          <div>
                            <span className="text-sm font-medium">Priority</span>
                            <Badge variant="outline" className="ml-2 text-neon-orange border-neon-orange">
                              {customerSupport.data.result.priority}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">Escalation Required</span>
                          {customerSupport.data.result.escalationRequired ? (
                            <CheckCircle className="h-4 w-4 text-red-400" />
                          ) : (
                            <CheckCircle className="h-4 w-4 text-green-400" />
                          )}
                          <span className="text-sm">
                            {customerSupport.data.result.escalationRequired ? 'Yes' : 'No'}
                          </span>
                        </div>

                        <div>
                          <span className="text-sm font-medium">Estimated Resolution</span>
                          <p className="text-neon-green font-bold">
                            {customerSupport.data.result.estimatedResolutionTime}
                          </p>
                        </div>

                        <div>
                          <span className="text-sm font-medium mb-2 block">Suggested Response</span>
                          <div className="text-sm bg-muted p-3 rounded max-h-32 overflow-y-auto">
                            {customerSupport.data.result.suggestedResponse}
                          </div>
                        </div>

                        <div>
                          <span className="text-sm font-medium mb-2 block">Follow-up Actions</span>
                          <div className="space-y-1">
                            {customerSupport.data.result.followUpActions.map((action: string, index: number) => (
                              <div key={index} className="text-sm text-muted-foreground bg-muted p-2 rounded">
                                • {action}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}