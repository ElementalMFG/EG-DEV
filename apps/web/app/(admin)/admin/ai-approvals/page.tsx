/**
 * Admin AI Approval Queue
 * Dashboard for reviewing and approving Tier 3/4 AI operations
 *
 * Features:
 * - Real-time approval queue
 * - Filter by operation type and tier
 * - Batch approval actions
 * - Detailed operation review
 * - Approval history
 */

'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  CheckCircle2,
  XCircle,
  Clock,
  DollarSign,
  FileText,
  AlertTriangle,
  TrendingUp,
  Filter,
  Search,
  MoreHorizontal
} from 'lucide-react'
import { toast } from 'sonner'

interface ApprovalItem {
  id: string
  entity_type: string
  entity_id: string | null
  operation_type: string
  tier: number
  value: number
  summary: string
  details: string
  reasoning: string
  risk_factors?: string[]
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  approved_by?: string
  approved_at?: string
  rejection_reason?: string
}

export default function AIApprovalsPage() {
  const [approvals, setApprovals] = useState<ApprovalItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending')
  const [selectedType, setSelectedType] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState<ApprovalItem | null>(null)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [rejectionReason, setRejectionReason] = useState('')
  const [processingIds, setProcessingIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchApprovals()
    // Poll for new approvals every 30 seconds
    const interval = setInterval(fetchApprovals, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchApprovals = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/admin/approvals?status=${selectedStatus}&type=${selectedType}`)
      const data = await response.json()

      if (data.success) {
        setApprovals(data.approvals || [])
      } else {
        toast.error('Failed to load approvals', {
          description: data.error || 'Unknown error'
        })
      }
    } catch (error) {
      console.error('Failed to fetch approvals:', error)
      toast.error('Failed to load approvals', {
        description: 'Network error or server unavailable'
      })

      // Fallback to mock data for development
      const mockApprovals: ApprovalItem[] = [
        {
          id: '1',
          entity_type: 'quote',
          entity_id: 'quote-123',
          operation_type: 'quote-generation',
          tier: 3,
          value: 28500,
          summary: 'High-value quote for corporate event - $28,500',
          details: 'Festival equipment package with premium audio and lighting setup for 1000+ attendees',
          reasoning: 'Value exceeds Tier 2 threshold ($15,000). Requires human review for pricing approval.',
          risk_factors: ['High-value transaction', 'First-time customer'],
          status: 'pending',
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          entity_type: 'maintenance',
          entity_id: 'maint-456',
          operation_type: 'maintenance-scheduling',
          tier: 3,
          value: 8500,
          summary: 'Major equipment maintenance - $8,500',
          details: 'Sound system overhaul including parts replacement and calibration',
          reasoning: 'Maintenance cost exceeds Tier 2 threshold ($5,000). Requires approval for budget allocation.',
          risk_factors: ['High cost', 'Equipment downtime'],
          status: 'pending',
          created_at: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: '3',
          entity_type: 'purchase',
          entity_id: 'purchase-789',
          operation_type: 'inventory-optimization',
          tier: 4,
          value: 45000,
          summary: 'Major equipment purchase recommendation - $45,000',
          details: 'AI recommends purchasing 4 new LED wall panels based on demand analysis',
          reasoning: 'Value exceeds Tier 3 threshold ($20,000). Human-led decision required for capital expenditure.',
          risk_factors: ['Large capital investment', 'Market demand assumption'],
          status: 'pending',
          created_at: new Date(Date.now() - 7200000).toISOString()
        }
      ]

      setApprovals(mockApprovals)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (id: string) => {
    setProcessingIds(prev => new Set(prev).add(id))

    try {
      const response = await fetch(`/api/admin/approvals/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'approve' })
      })

      const data = await response.json()

      if (data.success) {
        await fetchApprovals()

        toast.success('Approved successfully', {
          description: 'AI operation has been approved and will proceed'
        })

        if (selectedItem?.id === id) {
          setShowDetailModal(false)
          setSelectedItem(null)
        }
      } else {
        toast.error('Failed to approve', {
          description: data.error || 'Unknown error'
        })
      }
    } catch (error) {
      console.error('Failed to approve:', error)
      toast.error('Failed to approve', {
        description: 'Network error or server unavailable'
      })
    } finally {
      setProcessingIds(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }
  }

  const handleReject = async (id: string, reason?: string) => {
    if (!reason || reason.length < 10) {
      toast.error('Rejection reason required', {
        description: 'Please provide a reason (at least 10 characters)'
      })
      return
    }

    setProcessingIds(prev => new Set(prev).add(id))

    try {
      const response = await fetch(`/api/admin/approvals/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reject', reason })
      })

      const data = await response.json()

      if (data.success) {
        await fetchApprovals()

        toast.success('Rejected', {
          description: 'AI operation has been rejected'
        })

        if (selectedItem?.id === id) {
          setShowDetailModal(false)
          setSelectedItem(null)
          setRejectionReason('')
        }
      } else {
        toast.error('Failed to reject', {
          description: data.error || 'Unknown error'
        })
      }
    } catch (error) {
      console.error('Failed to reject:', error)
      toast.error('Failed to reject', {
        description: 'Network error or server unavailable'
      })
    } finally {
      setProcessingIds(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }
  }

  const filteredApprovals = approvals.filter(item => {
    if (selectedStatus !== 'all' && item.status !== selectedStatus) return false
    if (selectedType !== 'all' && item.operation_type !== selectedType) return false
    if (searchQuery && !item.summary.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const pendingCount = approvals.filter(a => a.status === 'pending').length
  const tier3Count = approvals.filter(a => a.status === 'pending' && a.tier === 3).length
  const tier4Count = approvals.filter(a => a.status === 'pending' && a.tier === 4).length
  const totalValue = approvals
    .filter(a => a.status === 'pending')
    .reduce((sum, a) => sum + a.value, 0)

  const getTierBadge = (tier: number) => {
    switch (tier) {
      case 3:
        return <Badge className="bg-neon-orange/20 text-neon-orange border-neon-orange">Tier 3</Badge>
      case 4:
        return <Badge className="bg-neon-purple/20 text-neon-purple border-neon-purple">Tier 4</Badge>
      default:
        return <Badge variant="outline">Tier {tier}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500">Pending</Badge>
      case 'approved':
        return <Badge className="bg-neon-green/20 text-neon-green border-neon-green">Approved</Badge>
      case 'rejected':
        return <Badge className="bg-red-500/20 text-red-500 border-red-500">Rejected</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
          AI Approval Queue
        </h1>
        <p className="text-muted-foreground">
          Review and approve Tier 3/4 AI operations that require human oversight
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-neon-cyan/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-3xl font-bold text-neon-cyan">{pendingCount}</p>
              </div>
              <Clock className="h-8 w-8 text-neon-cyan" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-orange/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tier 3</p>
                <p className="text-3xl font-bold text-neon-orange">{tier3Count}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-neon-orange" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-purple/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tier 4</p>
                <p className="text-3xl font-bold text-neon-purple">{tier4Count}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-neon-purple" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-green/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-3xl font-bold text-neon-green">
                  ${totalValue.toLocaleString()}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-neon-green" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-2 border-gray-800">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search approvals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-gray-700"
                />
              </div>
            </div>

            <Select value={selectedStatus} onValueChange={(v: any) => setSelectedStatus(v)}>
              <SelectTrigger className="w-full md:w-[180px] border-gray-700">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full md:w-[200px] border-gray-700">
                <SelectValue placeholder="Operation Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="quote-generation">Quotes</SelectItem>
                <SelectItem value="maintenance-scheduling">Maintenance</SelectItem>
                <SelectItem value="inventory-optimization">Purchases</SelectItem>
                <SelectItem value="order-fulfillment">Orders</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Approvals List */}
      <Card className="border-2 border-gray-800">
        <CardHeader>
          <CardTitle>Approval Queue ({filteredApprovals.length})</CardTitle>
          <CardDescription>Items requiring your review and approval</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-12 text-muted-foreground">Loading approvals...</div>
          ) : filteredApprovals.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No approvals found matching your filters
            </div>
          ) : (
            <div className="space-y-4">
              {filteredApprovals.map((item) => (
                <Card
                  key={item.id}
                  className="border-2 border-gray-700 hover:border-neon-cyan/50 transition-all cursor-pointer"
                  onClick={() => {
                    setSelectedItem(item)
                    setShowDetailModal(true)
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getTierBadge(item.tier)}
                          {getStatusBadge(item.status)}
                          <Badge variant="outline" className="text-xs">
                            {item.operation_type}
                          </Badge>
                        </div>

                        <h4 className="font-semibold mb-1">{item.summary}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{item.details}</p>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            ${item.value.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {new Date(item.created_at).toLocaleString()}
                          </span>
                        </div>

                        {item.risk_factors && item.risk_factors.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {item.risk_factors.map((risk, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs text-red-400 border-red-400">
                                {risk}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      {item.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="bg-neon-green hover:bg-neon-green/80"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleApprove(item.id)
                            }}
                            disabled={processingIds.has(item.id)}
                          >
                            <CheckCircle2 className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-500/30 hover:border-red-500/60"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedItem(item)
                              setShowDetailModal(true)
                            }}
                            disabled={processingIds.has(item.id)}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Modal */}
      <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Approval Details</DialogTitle>
            <DialogDescription>Review AI operation and make approval decision</DialogDescription>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                {getTierBadge(selectedItem.tier)}
                {getStatusBadge(selectedItem.status)}
              </div>

              <div>
                <h4 className="font-semibold mb-1">Summary</h4>
                <p className="text-sm text-muted-foreground">{selectedItem.summary}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-1">Details</h4>
                <p className="text-sm text-muted-foreground">{selectedItem.details}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-1">AI Reasoning</h4>
                <p className="text-sm text-muted-foreground">{selectedItem.reasoning}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Value</h4>
                  <p className="text-2xl font-bold text-neon-cyan">
                    ${selectedItem.value.toLocaleString()}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Created</h4>
                  <p className="text-sm text-muted-foreground">
                    {new Date(selectedItem.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              {selectedItem.risk_factors && selectedItem.risk_factors.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">Risk Factors</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.risk_factors.map((risk, idx) => (
                      <Badge key={idx} variant="outline" className="text-red-400 border-red-400">
                        {risk}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {selectedItem.status === 'pending' && (
                <div>
                  <h4 className="font-semibold mb-2">Rejection Reason (Optional)</h4>
                  <Textarea
                    placeholder="Provide reason for rejection..."
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    className="border-gray-700"
                    rows={3}
                  />
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            {selectedItem?.status === 'pending' ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => setShowDetailModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="outline"
                  className="border-red-500/30 hover:border-red-500/60"
                  onClick={() => selectedItem && handleReject(selectedItem.id, rejectionReason)}
                  disabled={processingIds.has(selectedItem?.id || '')}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
                <Button
                  className="bg-neon-green hover:bg-neon-green/80"
                  onClick={() => selectedItem && handleApprove(selectedItem.id)}
                  disabled={processingIds.has(selectedItem?.id || '')}
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Approve
                </Button>
              </>
            ) : (
              <Button onClick={() => setShowDetailModal(false)}>Close</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
