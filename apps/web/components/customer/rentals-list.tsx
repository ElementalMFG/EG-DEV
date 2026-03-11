'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Package,
  Calendar,
  Clock,
  MapPin,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Download,
  Plus,
  FileText,
  DollarSign,
  Truck
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface RentalItem {
  id: string
  rentalNumber: string
  rentalType: 'standard' | 'long_term' | 'try_before_buy' | 'subscription'
  status: 'confirmed' | 'prepared' | 'picked_up' | 'active' | 'returned' | 'overdue' | 'cancelled' | 'completed'
  rentalStartDate: string
  rentalEndDate: string
  actualPickupDate?: string
  actualReturnDate?: string
  extensionEndDate?: string
  totalRentalCost: number
  depositAmount: number
  depositPaid: boolean
  depositReturned: boolean
  lateFees?: number
  damageFees?: number
  deliveryMethod: 'pickup' | 'delivery' | 'customer_pickup'
  pickupAddress?: string
  returnAddress?: string
  contractSigned: boolean
  items?: Array<{
    id: string
    name: string
    quantity: number
    dailyRate: number
  }>
  daysRemaining?: number
  isOverdue?: boolean
}

interface RentalsListProps {
  rentals: RentalItem[]
  onViewDetails: (rentalId: string) => void
  onExtendRental?: (rentalId: string) => void
  onDownloadContract?: (rentalId: string) => void
  onRequestSupport?: (rentalId: string) => void
}

const RENTAL_TYPE_CONFIG = {
  standard: { label: 'Standard', color: 'text-neon-cyan', bgColor: 'bg-neon-cyan/10', borderColor: 'border-neon-cyan/30' },
  long_term: { label: 'Long-Term', color: 'text-neon-purple', bgColor: 'bg-neon-purple/10', borderColor: 'border-neon-purple/30' },
  try_before_buy: { label: 'Try Before Buy', color: 'text-neon-orange', bgColor: 'bg-neon-orange/10', borderColor: 'border-neon-orange/30' },
  subscription: { label: 'Subscription', color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' }
}

const STATUS_CONFIG = {
  confirmed: { label: 'Confirmed', icon: CheckCircle, color: 'text-neon-cyan', bgColor: 'bg-neon-cyan/10', borderColor: 'border-neon-cyan/30' },
  prepared: { label: 'Prepared', icon: Package, color: 'text-neon-purple', bgColor: 'bg-neon-purple/10', borderColor: 'border-neon-purple/30' },
  picked_up: { label: 'Picked Up', icon: Truck, color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  active: { label: 'Active', icon: CheckCircle, color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  returned: { label: 'Returned', icon: CheckCircle, color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  overdue: { label: 'Overdue', icon: AlertTriangle, color: 'text-neon-orange', bgColor: 'bg-neon-orange/10', borderColor: 'border-neon-orange/30' },
  cancelled: { label: 'Cancelled', icon: XCircle, color: 'text-gray-400', bgColor: 'bg-gray-400/10', borderColor: 'border-gray-400/30' },
  completed: { label: 'Completed', icon: CheckCircle, color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' }
}

const DELIVERY_METHOD_CONFIG = {
  pickup: { label: 'Store Pickup', icon: MapPin },
  delivery: { label: 'Delivery', icon: Truck },
  customer_pickup: { label: 'Customer Pickup', icon: MapPin }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatDateTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })
}

function getDaysRemainingColor(days: number): string {
  if (days < 0) return 'text-red-400'
  if (days === 0) return 'text-neon-orange'
  if (days <= 2) return 'text-neon-orange'
  if (days <= 5) return 'text-yellow-400'
  return 'text-neon-green'
}

export function RentalsList({ rentals, onViewDetails, onExtendRental, onDownloadContract, onRequestSupport }: RentalsListProps) {
  if (rentals.length === 0) {
    return (
      <Card className="border-2 border-gray-800">
        <CardContent className="p-12">
          <div className="text-center space-y-4">
            <Package className="h-16 w-16 text-gray-600 mx-auto" />
            <div>
              <h3 className="text-xl font-bold text-white mb-2">No Rentals Found</h3>
              <p className="text-muted-foreground">
                You don't have any rentals yet or no rentals match your filters.
              </p>
            </div>
            <Button variant="outline" className="border-neon-cyan/30 hover:border-neon-cyan/60">
              Browse Equipment
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {rentals.map((rental) => {
        const typeConfig = RENTAL_TYPE_CONFIG[rental.rentalType]
        const statusConfig = STATUS_CONFIG[rental.status]
        const deliveryConfig = DELIVERY_METHOD_CONFIG[rental.deliveryMethod]

        const StatusIcon = statusConfig.icon
        const DeliveryIcon = deliveryConfig.icon

        const isActive = rental.status === 'active' || rental.status === 'picked_up'
        const daysColor = rental.daysRemaining !== undefined ? getDaysRemainingColor(rental.daysRemaining) : 'text-gray-400'

        return (
          <Card
            key={rental.id}
            className={cn(
              'border-2 transition-all duration-300 hover:shadow-lg',
              statusConfig.borderColor,
              rental.isOverdue && 'border-red-400/50',
              'hover:border-opacity-100'
            )}
          >
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h3 className="text-lg font-bold text-white">
                        {rental.rentalNumber}
                      </h3>
                      <Badge
                        variant="outline"
                        className={cn(
                          'text-xs',
                          typeConfig.color,
                          typeConfig.borderColor
                        )}
                      >
                        {typeConfig.label}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={cn(
                          'text-xs',
                          statusConfig.color,
                          statusConfig.borderColor
                        )}
                      >
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig.label}
                      </Badge>
                      {!rental.contractSigned && isActive && (
                        <Badge variant="outline" className="text-xs text-neon-orange border-neon-orange/30">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Contract Pending
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(rental.rentalStartDate)} - {formatDate(rental.rentalEndDate)}
                      </span>
                      {rental.items && (
                        <>
                          <span>•</span>
                          <span>{rental.items.length} {rental.items.length === 1 ? 'item' : 'items'}</span>
                        </>
                      )}
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        {DeliveryIcon && <DeliveryIcon className="h-4 w-4" />}
                        {deliveryConfig.label}
                      </span>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <div className="text-2xl font-bold text-neon-cyan mb-1">
                      ${rental.totalRentalCost.toFixed(2)}
                    </div>
                    {rental.depositPaid && !rental.depositReturned && (
                      <div className="text-xs text-neon-orange">
                        Deposit: ${rental.depositAmount.toFixed(2)}
                      </div>
                    )}
                    {rental.depositReturned && (
                      <div className="text-xs text-neon-green flex items-center gap-1 justify-end">
                        <CheckCircle className="h-3 w-3" />
                        Deposit Returned
                      </div>
                    )}
                  </div>
                </div>

                {/* Days Remaining / Overdue Alert */}
                {isActive && rental.daysRemaining !== undefined && (
                  <div className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg',
                    rental.isOverdue ? 'bg-red-400/10 border border-red-400/30' : 'bg-neon-orange/5 border border-neon-orange/20'
                  )}>
                    {rental.isOverdue ? (
                      <>
                        <AlertTriangle className="h-4 w-4 text-red-400" />
                        <span className="text-sm font-medium text-red-400">
                          OVERDUE: {Math.abs(rental.daysRemaining)} days past return date
                        </span>
                        {rental.lateFees && rental.lateFees > 0 && (
                          <Badge className="ml-auto bg-red-400 text-black">
                            Late Fee: ${rental.lateFees.toFixed(2)}
                          </Badge>
                        )}
                      </>
                    ) : (
                      <>
                        <Clock className={cn('h-4 w-4', daysColor)} />
                        <span className={cn('text-sm font-medium', daysColor)}>
                          {rental.daysRemaining === 0 ? (
                            'Due today'
                          ) : rental.daysRemaining === 1 ? (
                            'Due tomorrow'
                          ) : (
                            `${rental.daysRemaining} days remaining`
                          )}
                        </span>
                      </>
                    )}
                  </div>
                )}

                {/* Extension Notice */}
                {rental.extensionEndDate && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-purple/5 border border-neon-purple/20">
                    <Plus className="h-4 w-4 text-neon-purple" />
                    <span className="text-sm text-white">
                      Extended until: <strong>{formatDate(rental.extensionEndDate)}</strong>
                    </span>
                  </div>
                )}

                {/* Items Preview */}
                {rental.items && rental.items.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-muted-foreground">Rental Items:</div>
                    <div className="space-y-1">
                      {rental.items.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-sm px-4 py-2 rounded-lg bg-gray-900/50">
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-neon-green" />
                            <span className="text-white">{item.name}</span>
                            <span className="text-muted-foreground">× {item.quantity}</span>
                          </div>
                          <span className="text-neon-cyan font-medium">
                            ${item.dailyRate.toFixed(2)}/day
                          </span>
                        </div>
                      ))}
                      {rental.items.length > 3 && (
                        <div className="text-sm text-muted-foreground px-4">
                          + {rental.items.length - 3} more {rental.items.length - 3 === 1 ? 'item' : 'items'}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Fees Display */}
                {(rental.damageFees && rental.damageFees > 0) && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-400/10 border border-red-400/30">
                    <AlertTriangle className="h-4 w-4 text-red-400" />
                    <span className="text-sm text-white">
                      Damage Fee: <strong className="text-red-400">${rental.damageFees.toFixed(2)}</strong>
                    </span>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-800">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-neon-cyan/30 hover:border-neon-cyan/60"
                    onClick={() => onViewDetails(rental.id)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>

                  {onDownloadContract && rental.contractSigned && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-purple/30 hover:border-neon-purple/60"
                      onClick={() => onDownloadContract(rental.id)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Contract
                    </Button>
                  )}

                  {onExtendRental && isActive && !rental.isOverdue && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-green/30 hover:border-neon-green/60"
                      onClick={() => onExtendRental(rental.id)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Extend Rental
                    </Button>
                  )}

                  {onRequestSupport && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-orange/30 hover:border-neon-orange/60"
                      onClick={() => onRequestSupport(rental.id)}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Request Support
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
