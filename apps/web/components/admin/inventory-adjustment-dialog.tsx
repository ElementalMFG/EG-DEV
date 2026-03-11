'use client'

/**
 * Inventory Adjustment Dialog
 * Allows admins to manually adjust equipment inventory levels
 * with reason tracking and audit trail
 */

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, AlertCircle, Plus, Minus } from 'lucide-react'

interface InventoryAdjustmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  equipment: {
    id: string
    name: string
    sku: string
    available_quantity: number
    total_quantity: number
  }
  onSuccess?: () => void
}

const ADJUSTMENT_REASONS = [
  { value: 'purchase', label: 'New Purchase' },
  { value: 'damaged', label: 'Damaged/Lost' },
  { value: 'returned', label: 'Returned from Rental' },
  { value: 'maintenance', label: 'Sent to Maintenance' },
  { value: 'sold', label: 'Sold' },
  { value: 'donated', label: 'Donated' },
  { value: 'theft', label: 'Theft/Missing' },
  { value: 'audit', label: 'Inventory Audit Correction' },
  { value: 'other', label: 'Other' },
]

export function InventoryAdjustmentDialog({
  open,
  onOpenChange,
  equipment,
  onSuccess,
}: InventoryAdjustmentDialogProps) {
  const [adjustmentType, setAdjustmentType] = useState<'add' | 'subtract'>('add')
  const [quantity, setQuantity] = useState('1')
  const [reason, setReason] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    setError('')

    if (!reason) {
      setError('Please select a reason for the adjustment')
      return
    }

    const adjustmentAmount = parseInt(quantity)
    if (isNaN(adjustmentAmount) || adjustmentAmount <= 0) {
      setError('Please enter a valid quantity')
      return
    }

    const finalQuantity = adjustmentType === 'add'
      ? equipment.total_quantity + adjustmentAmount
      : equipment.total_quantity - adjustmentAmount

    if (finalQuantity < 0) {
      setError('Adjustment would result in negative inventory')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/admin/inventory/adjust', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          equipmentId: equipment.id,
          adjustmentType,
          quantity: adjustmentAmount,
          reason,
          notes,
          previousQuantity: equipment.total_quantity,
          newQuantity: finalQuantity,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to adjust inventory')
      }

      onSuccess?.()
      onOpenChange(false)

      // Reset form
      setAdjustmentType('add')
      setQuantity('1')
      setReason('')
      setNotes('')
    } catch (err: any) {
      setError(err.message || 'Failed to adjust inventory')
    } finally {
      setLoading(false)
    }
  }

  const newQuantity = adjustmentType === 'add'
    ? equipment.total_quantity + parseInt(quantity || '0')
    : equipment.total_quantity - parseInt(quantity || '0')

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Adjust Inventory</DialogTitle>
          <DialogDescription>
            Manually adjust inventory levels for {equipment.name}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {/* Current Quantities */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Current Total</Label>
              <div className="text-2xl font-bold">{equipment.total_quantity}</div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Available</Label>
              <div className="text-2xl font-bold text-green-500">
                {equipment.available_quantity}
              </div>
            </div>
          </div>

          {/* Adjustment Type */}
          <div className="space-y-2">
            <Label>Adjustment Type</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant={adjustmentType === 'add' ? 'default' : 'outline'}
                onClick={() => setAdjustmentType('add')}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Stock
              </Button>
              <Button
                type="button"
                variant={adjustmentType === 'subtract' ? 'default' : 'outline'}
                onClick={() => setAdjustmentType('subtract')}
                className="w-full"
              >
                <Minus className="h-4 w-4 mr-2" />
                Remove Stock
              </Button>
            </div>
          </div>

          {/* Quantity */}
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* New Quantity Preview */}
          <div className="rounded-lg border border-border bg-muted/50 p-3">
            <div className="text-sm text-muted-foreground mb-1">New Total Quantity</div>
            <div className={`text-3xl font-bold ${newQuantity < 0 ? 'text-destructive' : 'text-green-500'}`}>
              {equipment.total_quantity} {adjustmentType === 'add' ? '+' : '-'} {quantity || 0} = {newQuantity}
            </div>
            {newQuantity < 0 && (
              <div className="text-xs text-destructive mt-1">
                Cannot have negative inventory
              </div>
            )}
          </div>

          {/* Reason */}
          <div className="space-y-2">
            <Label htmlFor="reason">Reason *</Label>
            <Select value={reason} onValueChange={setReason} disabled={loading}>
              <SelectTrigger>
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                {ADJUSTMENT_REASONS.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add any additional details about this adjustment..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              disabled={loading}
              rows={3}
            />
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading || newQuantity < 0}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Confirm Adjustment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
