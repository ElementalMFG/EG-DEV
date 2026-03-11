'use client'

/**
 * Equipment Maintenance Tracker
 * Allows admins to schedule, track, and manage equipment maintenance
 */

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar } from '@/components/ui/calendar'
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Wrench,
  Calendar as CalendarIcon,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus,
} from 'lucide-react'
import { format } from 'date-fns'

interface MaintenanceRecord {
  id: string
  equipment_id: string
  equipment_name: string
  maintenance_type: 'routine' | 'repair' | 'inspection' | 'calibration'
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
  scheduled_date: string
  completed_date?: string
  technician: string
  notes: string
  cost?: number
}

const MAINTENANCE_TYPES = [
  { value: 'routine', label: 'Routine Maintenance', icon: Wrench },
  { value: 'repair', label: 'Repair', icon: AlertCircle },
  { value: 'inspection', label: 'Inspection', icon: CheckCircle },
  { value: 'calibration', label: 'Calibration', icon: Clock },
]

export function MaintenanceTracker() {
  const [records, setRecords] = useState<MaintenanceRecord[]>([])
  const [showScheduleDialog, setShowScheduleDialog] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    equipmentId: '',
    maintenanceType: '',
    technician: '',
    notes: '',
  })

  useEffect(() => {
    fetchMaintenanceRecords()
  }, [])

  const fetchMaintenanceRecords = async () => {
    try {
      const response = await fetch('/api/admin/maintenance/schedule')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setRecords(data.records || [])
    } catch (err) {
      console.error('Failed to fetch maintenance records:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleScheduleMaintenance = async () => {
    if (!selectedDate || !formData.equipmentId || !formData.maintenanceType || !formData.technician) {
      return
    }

    try {
      const response = await fetch('/api/admin/maintenance/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          equipmentId: formData.equipmentId,
          maintenanceType: formData.maintenanceType,
          scheduledDate: selectedDate.toISOString(),
          technician: formData.technician,
          notes: formData.notes,
        }),
      })

      if (!response.ok) throw new Error('Failed to schedule')

      await fetchMaintenanceRecords()
      setShowScheduleDialog(false)
      setFormData({
        equipmentId: '',
        maintenanceType: '',
        technician: '',
        notes: '',
      })
      setSelectedDate(undefined)
    } catch (err) {
      console.error('Failed to schedule maintenance:', err)
    }
  }

  const getStatusBadge = (status: string) => {
    const configs = {
      scheduled: { variant: 'outline' as const, className: 'border-blue-500/50 text-blue-500' },
      in_progress: { variant: 'outline' as const, className: 'border-orange-500/50 text-orange-500' },
      completed: { variant: 'outline' as const, className: 'border-green-500/50 text-green-500' },
      cancelled: { variant: 'outline' as const, className: 'border-gray-500/50 text-gray-500' },
    }
    return configs[status as keyof typeof configs] || configs.scheduled
  }

  const upcomingMaintenance = records.filter(r =>
    r.status === 'scheduled' &&
    new Date(r.scheduled_date) >= new Date()
  ).length

  const inProgressCount = records.filter(r => r.status === 'in_progress').length

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-orange-500" />
                Maintenance Schedule
              </CardTitle>
              <CardDescription>
                Track equipment maintenance and repairs
              </CardDescription>
            </div>
            <Button onClick={() => setShowScheduleDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Schedule Maintenance
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-4">
              <div className="flex items-center gap-2 mb-2">
                <CalendarIcon className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-500">Upcoming</span>
              </div>
              <div className="text-2xl font-bold">{upcomingMaintenance}</div>
              <p className="text-xs text-muted-foreground mt-1">Scheduled tasks</p>
            </div>

            <div className="rounded-lg border border-orange-500/20 bg-orange-500/10 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-medium text-orange-500">In Progress</span>
              </div>
              <div className="text-2xl font-bold">{inProgressCount}</div>
              <p className="text-xs text-muted-foreground mt-1">Active work</p>
            </div>

            <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-green-500">This Month</span>
              </div>
              <div className="text-2xl font-bold">
                {records.filter(r =>
                  r.status === 'completed' &&
                  new Date(r.completed_date || '').getMonth() === new Date().getMonth()
                ).length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Completed</p>
            </div>
          </div>

          {/* Maintenance Records Table */}
          {records.length === 0 ? (
            <div className="text-center py-12 border rounded-lg">
              <Wrench className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground">No maintenance records yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Schedule maintenance to keep equipment in top condition
              </p>
            </div>
          ) : (
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Equipment</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Scheduled</TableHead>
                    <TableHead>Technician</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.equipment_name}</TableCell>
                      <TableCell>
                        {MAINTENANCE_TYPES.find(t => t.value === record.maintenance_type)?.label}
                      </TableCell>
                      <TableCell>
                        {format(new Date(record.scheduled_date), 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>{record.technician}</TableCell>
                      <TableCell>
                        <Badge {...getStatusBadge(record.status)}>
                          {record.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {record.cost ? `$${record.cost.toFixed(2)}` : '-'}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Schedule Maintenance Dialog */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Schedule Maintenance</DialogTitle>
            <DialogDescription>
              Create a new maintenance task for equipment
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Equipment</Label>
                <Select value={formData.equipmentId} onValueChange={(value) => setFormData(prev => ({ ...prev, equipmentId: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select equipment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="eq1">QSC K12.2 Speaker #001</SelectItem>
                    <SelectItem value="eq2">Shure SM58 Microphone #003</SelectItem>
                    <SelectItem value="eq3">Yamaha MG16XU Mixer #002</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Maintenance Type</Label>
                <Select value={formData.maintenanceType} onValueChange={(value) => setFormData(prev => ({ ...prev, maintenanceType: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {MAINTENANCE_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Scheduled Date</Label>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date()}
                className="rounded-md border"
              />
            </div>

            <div className="space-y-2">
              <Label>Assigned Technician</Label>
              <Input
                placeholder="Technician name"
                value={formData.technician}
                onChange={(e) => setFormData(prev => ({ ...prev, technician: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Maintenance details, concerns, or special instructions..."
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowScheduleDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleScheduleMaintenance}>
              Schedule Maintenance
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
