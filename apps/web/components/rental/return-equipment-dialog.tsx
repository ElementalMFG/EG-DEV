/**
 * Return Equipment Dialog
 * Allows customers to initiate the equipment return process
 */

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useToast } from '@/hooks/use-toast'
import { Loader2, Package, AlertCircle, CheckCircle } from 'lucide-react'

interface ReturnEquipmentDialogProps {
  rentalId: string
  equipmentName: string
  onReturnInitiated?: () => void
}

export function ReturnEquipmentDialog({
  rentalId,
  equipmentName,
  onReturnInitiated
}: ReturnEquipmentDialogProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [returnMethod, setReturnMethod] = useState<'dropoff' | 'pickup'>('dropoff')
  const [returnNotes, setReturnNotes] = useState('')
  const [damageReport, setDamageReport] = useState('')
  const { toast } = useToast()

  const handleSubmit = async () => {
    setLoading(true)

    try {
      const response = await fetch(`/api/rentals/${rentalId}/return`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          returnMethod,
          returnNotes,
          damageReport: damageReport || null,
          returnDate: new Date().toISOString(),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to initiate return')
      }

      toast({
        title: 'Return Initiated',
        description: 'We\'ll inspect your equipment and process the return shortly.',
      })

      setOpen(false)
      onReturnInitiated?.()
    } catch (err: any) {
      toast({
        title: 'Error',
        description: err.message || 'Failed to initiate return',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-neon-cyan text-black hover:bg-neon-cyan/90">
          <Package className="h-4 w-4 mr-2" />
          Initiate Return
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[525px] border-gray-800 bg-gray-950">
        <DialogHeader>
          <DialogTitle className="text-neon-cyan">Return Equipment</DialogTitle>
          <DialogDescription>
            Initiate the return process for {equipmentName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Return Method */}
          <div className="space-y-3">
            <Label>Return Method</Label>
            <RadioGroup
              value={returnMethod}
              onValueChange={(value: 'dropoff' | 'pickup') => setReturnMethod(value)}
            >
              <div className="flex items-center space-x-2 border border-gray-800 rounded-lg p-3 hover:border-neon-cyan/50 transition-colors">
                <RadioGroupItem value="dropoff" id="dropoff" />
                <Label htmlFor="dropoff" className="flex-1 cursor-pointer">
                  <div>
                    <p className="font-semibold">Drop Off</p>
                    <p className="text-sm text-muted-foreground">
                      I will drop off the equipment at your location
                    </p>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 border border-gray-800 rounded-lg p-3 hover:border-neon-cyan/50 transition-colors">
                <RadioGroupItem value="pickup" id="pickup" />
                <Label htmlFor="pickup" className="flex-1 cursor-pointer">
                  <div>
                    <p className="font-semibold">Request Pickup</p>
                    <p className="text-sm text-muted-foreground">
                      Request pickup at the delivery address
                    </p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Return Notes */}
          <div className="space-y-2">
            <Label htmlFor="return-notes">Return Notes (Optional)</Label>
            <Textarea
              id="return-notes"
              placeholder="Any notes about the return..."
              value={returnNotes}
              onChange={(e) => setReturnNotes(e.target.value)}
              className="bg-gray-900 border-gray-700"
              rows={3}
            />
          </div>

          {/* Damage Report */}
          <div className="space-y-2">
            <Label htmlFor="damage-report">Damage Report (If Any)</Label>
            <Textarea
              id="damage-report"
              placeholder="Report any damage or issues with the equipment..."
              value={damageReport}
              onChange={(e) => setDamageReport(e.target.value)}
              className="bg-gray-900 border-gray-700"
              rows={3}
            />
            <p className="text-xs text-muted-foreground">
              Please report any damage honestly. This helps us maintain our equipment.
            </p>
          </div>

          {/* Info Alert */}
          <Alert className="border-blue-500/30 bg-blue-500/10">
            <AlertCircle className="h-4 w-4 text-blue-400" />
            <AlertDescription className="text-blue-400 text-sm">
              <strong>Important:</strong> After submitting, our team will inspect the equipment
              and confirm the return. You'll receive a confirmation email once processing is complete.
            </AlertDescription>
          </Alert>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={loading}
            className="border-gray-700"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-neon-cyan text-black hover:bg-neon-cyan/90"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Initiate Return
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
