'use client'

/**
 * Low Stock Alerts Component
 * Displays equipment that is below the minimum stock threshold
 * with quick action buttons for reordering
 */

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { AlertTriangle, Package, Plus, RefreshCw, TrendingDown } from 'lucide-react'

interface LowStockItem {
  id: string
  name: string
  sku: string
  category: string
  available_quantity: number
  total_quantity: number
  minimum_stock_level: number
  reorder_point: number
  stock_percentage: number
}

export function LowStockAlerts() {
  const [alerts, setAlerts] = useState<LowStockItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchLowStockItems()
  }, [])

  const fetchLowStockItems = async () => {
    try {
      const response = await fetch('/api/admin/inventory/low-stock')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setAlerts(data.items || [])
    } catch (err: any) {
      setError(err.message || 'Failed to load low stock alerts')
    } finally {
      setLoading(false)
    }
  }

  const getSeverity = (percentage: number): 'critical' | 'warning' | 'low' => {
    if (percentage <= 20) return 'critical'
    if (percentage <= 40) return 'warning'
    return 'low'
  }

  const getSeverityColor = (severity: 'critical' | 'warning' | 'low') => {
    switch (severity) {
      case 'critical': return 'text-red-500 bg-red-500/10 border-red-500/20'
      case 'warning': return 'text-orange-500 bg-orange-500/10 border-orange-500/20'
      case 'low': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            Low Stock Alerts
          </CardTitle>
          <CardDescription>Loading inventory status...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <RefreshCw className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            Low Stock Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  const criticalItems = alerts.filter(a => getSeverity(a.stock_percentage) === 'critical')
  const warningItems = alerts.filter(a => getSeverity(a.stock_percentage) === 'warning')

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Low Stock Alerts
            </CardTitle>
            <CardDescription>
              {alerts.length === 0 ? 'All items well-stocked' : `${alerts.length} items need attention`}
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchLowStockItems}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <Package className="h-12 w-12 mx-auto text-green-500 mb-3" />
            <p className="text-sm text-muted-foreground">
              All equipment is at healthy stock levels
            </p>
          </div>
        ) : (
          <>
            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3">
                <div className="text-2xl font-bold text-red-500">{criticalItems.length}</div>
                <div className="text-xs text-muted-foreground">Critical (&lt;20%)</div>
              </div>
              <div className="rounded-lg border border-orange-500/20 bg-orange-500/10 p-3">
                <div className="text-2xl font-bold text-orange-500">{warningItems.length}</div>
                <div className="text-xs text-muted-foreground">Warning (&lt;40%)</div>
              </div>
              <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-3">
                <div className="text-2xl font-bold text-yellow-500">{alerts.length - criticalItems.length - warningItems.length}</div>
                <div className="text-xs text-muted-foreground">Low Stock</div>
              </div>
            </div>

            {/* Low Stock Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Equipment</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Stock</TableHead>
                    <TableHead className="text-right">Min Level</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {alerts.map((item) => {
                    const severity = getSeverity(item.stock_percentage)
                    return (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell className="text-muted-foreground">{item.sku}</TableCell>
                        <TableCell>{item.category}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex flex-col items-end">
                            <span className="font-semibold">{item.available_quantity}</span>
                            <span className="text-xs text-muted-foreground">of {item.total_quantity}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">{item.minimum_stock_level}</TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            <Badge
                              variant="outline"
                              className={getSeverityColor(severity)}
                            >
                              <TrendingDown className="h-3 w-3 mr-1" />
                              {severity.charAt(0).toUpperCase() + severity.slice(1)}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {item.stock_percentage}% remaining
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="outline">
                              <Plus className="h-3 w-3 mr-1" />
                              Restock
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
