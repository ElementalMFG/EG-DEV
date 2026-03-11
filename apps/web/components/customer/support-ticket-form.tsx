'use client'

/**
 * Support Ticket Form Component
 * PHASE4.8: Create new support tickets with file attachments
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
import { MessageSquare, Upload, X, Send, Loader2 } from 'lucide-react'

interface SupportTicketFormProps {
  onSuccess?: (ticketId: string) => void
}

export function SupportTicketForm({ onSuccess }: SupportTicketFormProps) {
  const [issueType, setIssueType] = useState('')
  const [priority, setPriority] = useState('normal')
  const [relatedId, setRelatedId] = useState('')
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [attachments, setAttachments] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const validFiles = files.filter(file => {
      // Max 10MB per file
      if (file.size > 10 * 1024 * 1024) {
        alert(`${file.name} is too large. Maximum file size is 10MB.`)
        return false
      }
      return true
    })

    setAttachments(prev => [...prev, ...validFiles].slice(0, 5)) // Max 5 files
  }

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index))
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!issueType) {
      newErrors.issueType = 'Please select an issue type'
    }
    if (!subject.trim()) {
      newErrors.subject = 'Subject is required'
    }
    if (!description.trim()) {
      newErrors.description = 'Description is required'
    }
    if (description.length < 20) {
      newErrors.description = 'Please provide more details (at least 20 characters)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // TODO: Implement file upload and ticket creation API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Generate mock ticket ID
      const ticketId = 'TKT-' + Math.random().toString(36).substr(2, 9).toUpperCase()

      // Reset form
      setIssueType('')
      setPriority('normal')
      setRelatedId('')
      setSubject('')
      setDescription('')
      setAttachments([])
      setErrors({})

      alert(`Support ticket created successfully! Ticket ID: ${ticketId}`)
      onSuccess?.(ticketId)
    } catch (error) {
      setErrors({ submit: 'Failed to create support ticket. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <Card className="border-neon-green/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-neon-green" />
          Submit Support Ticket
        </CardTitle>
        <CardDescription>
          Describe your issue and our support team will get back to you
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Issue Type */}
          <div className="space-y-2">
            <Label htmlFor="issueType">
              Issue Type <span className="text-red-400">*</span>
            </Label>
            <Select value={issueType} onValueChange={setIssueType}>
              <SelectTrigger id="issueType" className={errors.issueType ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select issue type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="order">Order Issue</SelectItem>
                <SelectItem value="rental">Rental Issue</SelectItem>
                <SelectItem value="equipment">Equipment Problem</SelectItem>
                <SelectItem value="billing">Billing Question</SelectItem>
                <SelectItem value="account">Account Issue</SelectItem>
                <SelectItem value="technical">Technical Support</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.issueType && (
              <p className="text-xs text-red-400">{errors.issueType}</p>
            )}
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <Label htmlFor="priority">Priority Level</Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger id="priority">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low - General inquiry</SelectItem>
                <SelectItem value="normal">Normal - Standard issue</SelectItem>
                <SelectItem value="high">High - Urgent issue</SelectItem>
                <SelectItem value="critical">Critical - Service disruption</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Related Order/Rental ID */}
          {(issueType === 'order' || issueType === 'rental') && (
            <div className="space-y-2">
              <Label htmlFor="relatedId">
                {issueType === 'order' ? 'Order Number' : 'Rental ID'} (Optional)
              </Label>
              <Input
                id="relatedId"
                placeholder={issueType === 'order' ? 'O-2025-0123' : 'R-2025-0456'}
                value={relatedId}
                onChange={(e) => setRelatedId(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                This helps us locate your {issueType} faster
              </p>
            </div>
          )}

          {/* Subject */}
          <div className="space-y-2">
            <Label htmlFor="subject">
              Subject <span className="text-red-400">*</span>
            </Label>
            <Input
              id="subject"
              placeholder="Brief description of your issue"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value)
                setErrors({ ...errors, subject: '' })
              }}
              className={errors.subject ? 'border-red-500' : ''}
              required
            />
            {errors.subject && (
              <p className="text-xs text-red-400">{errors.subject}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">
              Description <span className="text-red-400">*</span>
            </Label>
            <Textarea
              id="description"
              placeholder="Please provide detailed information about your issue..."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value)
                setErrors({ ...errors, description: '' })
              }}
              className={errors.description ? 'border-red-500' : ''}
              rows={6}
              required
            />
            <div className="flex items-center justify-between text-xs">
              {errors.description ? (
                <p className="text-red-400">{errors.description}</p>
              ) : (
                <p className="text-muted-foreground">
                  Be as specific as possible to help us resolve your issue quickly
                </p>
              )}
              <span className="text-muted-foreground">{description.length} characters</span>
            </div>
          </div>

          {/* File Attachments */}
          <div className="space-y-2">
            <Label htmlFor="attachments">Attachments (Optional)</Label>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Input
                  id="attachments"
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                  accept="image/*,.pdf,.doc,.docx,.txt"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('attachments')?.click()}
                  disabled={attachments.length >= 5}
                  className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Files
                </Button>
                <span className="text-xs text-muted-foreground">
                  Max 5 files, 10MB each
                </span>
              </div>

              {/* Attachment List */}
              {attachments.length > 0 && (
                <div className="space-y-2">
                  {attachments.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border border-gray-800 rounded-lg bg-black/20"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{file.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {formatFileSize(file.size)}
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeAttachment(index)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Error Message */}
          {errors.submit && (
            <div className="p-3 border border-red-500/50 bg-red-500/10 rounded-lg">
              <p className="text-sm text-red-400">{errors.submit}</p>
            </div>
          )}

          {/* Expected Response Time */}
          <div className="p-4 border border-neon-cyan/30 rounded-lg bg-neon-cyan/5">
            <h4 className="text-sm font-semibold text-neon-cyan mb-2">Expected Response Time</h4>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>• Low Priority: Within 48 hours</p>
              <p>• Normal Priority: Within 24 hours</p>
              <p>• High Priority: Within 4 hours</p>
              <p>• Critical: Within 1 hour</p>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-neon-green text-black hover:bg-neon-green/90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Submit Ticket
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
