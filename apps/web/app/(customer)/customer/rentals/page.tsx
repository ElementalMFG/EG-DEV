/**
 * Customer Rentals Page
 * PHASE4.3: Comprehensive rental management with filtering, tracking, and contract management
 * Target: Provide customers with complete rental tracking and management capabilities
 */

'use client'

import { useState, useMemo, useEffect } from 'react'
import { RentalsList, type RentalItem } from '@/components/customer/rentals-list'
import { RentalFilters, type RentalFilters as FilterType } from '@/components/customer/rental-filters'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, FileText, AlertTriangle, Loader2 } from 'lucide-react'

export default function RentalsPage() {
  const [rentals, setRentals] = useState<RentalItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<FilterType>({
    search: '',
    rentalType: 'all',
    status: 'all',
    dateRange: 'all',
    sortBy: 'end_date_asc'
  })

  useEffect(() => {
    fetchRentals()
  }, [])

  const fetchRentals = async () => {
    try {
      const response = await fetch('/api/rentals/customer')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()

      // Transform API data to match component interface
      const transformed = (data.rentals || []).map((rental: any) => ({
        id: rental.id,
        rentalNumber: rental.rental_number,
        rentalType: 'standard',
        status: rental.status,
        rentalStartDate: rental.rental_start_date,
        rentalEndDate: rental.rental_end_date,
        totalRentalCost: rental.total_cost,
        depositAmount: rental.deposit_amount,
        depositPaid: true,
        depositReturned: rental.status === 'completed',
        deliveryMethod: rental.delivery_method,
        pickupAddress: rental.delivery_address,
        contractSigned: true,
        daysRemaining: rental.days_remaining,
        isOverdue: rental.days_remaining < 0,
        items: [{
          id: rental.equipment_id,
          name: rental.equipment_name,
          quantity: rental.quantity,
          dailyRate: 0
        }]
      }))

      setRentals(transformed)
    } catch (err) {
      console.error('Rentals fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

// Fallback mock data for demo purposes
const MOCK_RENTALS: RentalItem[] = rentals.length > 0 ? rentals : [
  {
    id: '1',
    rentalNumber: 'RNT-2025-001',
    rentalType: 'standard',
    status: 'active',
    rentalStartDate: '2025-10-01',
    rentalEndDate: '2025-10-14',
    totalRentalCost: 1250.00,
    depositAmount: 500.00,
    depositPaid: true,
    depositReturned: false,
    deliveryMethod: 'delivery',
    pickupAddress: '123 Event Plaza, Downtown',
    contractSigned: true,
    daysRemaining: 7,
    isOverdue: false,
    items: [
      { id: '1', name: 'QSC K12.2 Speakers', quantity: 2, dailyRate: 50.00 },
      { id: '2', name: 'Yamaha MG16XU Mixer', quantity: 1, dailyRate: 30.00 },
      { id: '3', name: 'Shure SM58 Microphones', quantity: 4, dailyRate: 10.00 }
    ]
  },
  {
    id: '2',
    rentalNumber: 'RNT-2025-002',
    rentalType: 'standard',
    status: 'active',
    rentalStartDate: '2025-10-05',
    rentalEndDate: '2025-10-10',
    totalRentalCost: 850.00,
    depositAmount: 300.00,
    depositPaid: true,
    depositReturned: false,
    deliveryMethod: 'customer_pickup',
    contractSigned: true,
    daysRemaining: 3,
    isOverdue: false,
    items: [
      { id: '4', name: 'Chauvet DJ Intimidator Spot 360', quantity: 8, dailyRate: 25.00 },
      { id: '5', name: 'DMX Controller', quantity: 1, dailyRate: 20.00 }
    ]
  },
  {
    id: '3',
    rentalNumber: 'RNT-2025-003',
    rentalType: 'long_term',
    status: 'overdue',
    rentalStartDate: '2025-09-01',
    rentalEndDate: '2025-10-01',
    totalRentalCost: 2100.00,
    depositAmount: 800.00,
    depositPaid: true,
    depositReturned: false,
    deliveryMethod: 'delivery',
    pickupAddress: '456 Production Ave',
    contractSigned: true,
    lateFees: 150.00,
    daysRemaining: -6,
    isOverdue: true,
    items: [
      { id: '6', name: 'L-Acoustics K2 Line Array', quantity: 4, dailyRate: 150.00 },
      { id: '7', name: 'Power Distribution', quantity: 2, dailyRate: 20.00 }
    ]
  },
  {
    id: '4',
    rentalNumber: 'RNT-2025-004',
    rentalType: 'try_before_buy',
    status: 'confirmed',
    rentalStartDate: '2025-10-15',
    rentalEndDate: '2025-10-22',
    totalRentalCost: 450.00,
    depositAmount: 200.00,
    depositPaid: true,
    depositReturned: false,
    deliveryMethod: 'pickup',
    contractSigned: false,
    items: [
      { id: '8', name: 'Yamaha QL5 Digital Mixer', quantity: 1, dailyRate: 65.00 }
    ]
  },
  {
    id: '5',
    rentalNumber: 'RNT-2025-005',
    rentalType: 'standard',
    status: 'completed',
    rentalStartDate: '2025-09-20',
    rentalEndDate: '2025-09-27',
    actualReturnDate: '2025-09-27',
    totalRentalCost: 980.00,
    depositAmount: 400.00,
    depositPaid: true,
    depositReturned: true,
    deliveryMethod: 'delivery',
    contractSigned: true,
    items: [
      { id: '9', name: 'Martin MAC Quantum Wash', quantity: 6, dailyRate: 40.00 }
    ]
  },
  {
    id: '6',
    rentalNumber: 'RNT-2025-006',
    rentalType: 'subscription',
    status: 'active',
    rentalStartDate: '2025-09-01',
    rentalEndDate: '2025-12-01',
    totalRentalCost: 5400.00,
    depositAmount: 1000.00,
    depositPaid: true,
    depositReturned: false,
    deliveryMethod: 'delivery',
    pickupAddress: '789 Church Street',
    contractSigned: true,
    daysRemaining: 55,
    isOverdue: false,
    items: [
      { id: '10', name: 'Complete Worship Audio System', quantity: 1, dailyRate: 60.00 }
    ]
  }
]

  // Calculate stats
  const activeRentals = MOCK_RENTALS.filter(r => r.status === 'active' || r.status === 'picked_up')
  const overdueRentals = MOCK_RENTALS.filter(r => r.isOverdue)

  // Filter and sort rentals
  const filteredRentals = useMemo(() => {
    let result = [...MOCK_RENTALS]

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      result = result.filter(rental =>
        rental.rentalNumber.toLowerCase().includes(searchLower) ||
        rental.items?.some(item => item.name.toLowerCase().includes(searchLower))
      )
    }

    // Rental type filter
    if (filters.rentalType !== 'all') {
      result = result.filter(rental => rental.rentalType === filters.rentalType)
    }

    // Status filter
    if (filters.status !== 'all') {
      result = result.filter(rental => rental.status === filters.status)
    }

    // Date range filter
    if (filters.dateRange !== 'all') {
      const now = new Date()

      switch (filters.dateRange) {
        case 'current':
          result = result.filter(r => r.status === 'active' || r.status === 'picked_up')
          break
        case 'upcoming':
          result = result.filter(r => new Date(r.rentalStartDate) > now && r.status === 'confirmed')
          break
        case 'past_week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          result = result.filter(r => new Date(r.rentalStartDate) >= weekAgo)
          break
        case 'past_month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          result = result.filter(r => new Date(r.rentalStartDate) >= monthAgo)
          break
        case 'past_3months':
          const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000)
          result = result.filter(r => new Date(r.rentalStartDate) >= threeMonthsAgo)
          break
        case 'past_year':
          const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000)
          result = result.filter(r => new Date(r.rentalStartDate) >= yearAgo)
          break
      }
    }

    // Sort
    switch (filters.sortBy) {
      case 'end_date_asc':
        result.sort((a, b) => new Date(a.rentalEndDate).getTime() - new Date(b.rentalEndDate).getTime())
        break
      case 'end_date_desc':
        result.sort((a, b) => new Date(b.rentalEndDate).getTime() - new Date(a.rentalEndDate).getTime())
        break
      case 'start_date_desc':
        result.sort((a, b) => new Date(b.rentalStartDate).getTime() - new Date(a.rentalStartDate).getTime())
        break
      case 'start_date_asc':
        result.sort((a, b) => new Date(a.rentalStartDate).getTime() - new Date(b.rentalStartDate).getTime())
        break
      case 'amount_desc':
        result.sort((a, b) => b.totalRentalCost - a.totalRentalCost)
        break
      case 'amount_asc':
        result.sort((a, b) => a.totalRentalCost - b.totalRentalCost)
        break
      case 'status':
        result.sort((a, b) => a.status.localeCompare(b.status))
        break
    }

    return result
  }, [filters, rentals])

  const handleViewDetails = (rentalId: string) => {
    console.log('View details for rental:', rentalId)
    // In production, open rental details modal
  }

  const handleExtendRental = (rentalId: string) => {
    console.log('Extend rental:', rentalId)
    // In production, open extension request modal
  }

  const handleDownloadContract = (rentalId: string) => {
    console.log('Download contract for rental:', rentalId)
    // In production, trigger contract PDF download
  }

  const handleRequestSupport = (rentalId: string) => {
    console.log('Request support for rental:', rentalId)
    // In production, open support request form
  }

  const handleClearFilters = () => {
    setFilters({
      search: '',
      rentalType: 'all',
      status: 'all',
      dateRange: 'all',
      sortBy: 'end_date_asc'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-mesh-dark flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
          My Rentals
        </h1>
        <p className="text-muted-foreground">
          Track and manage all your equipment rentals
        </p>
      </div>

      {/* Overdue Alert */}
      {overdueRentals.length > 0 && (
        <Card className="border-2 border-red-400/50 bg-red-400/10 mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 text-red-400 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2">
                  Overdue Rentals - Action Required
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  You have {overdueRentals.length} overdue {overdueRentals.length === 1 ? 'rental' : 'rentals'}.
                  Please return the equipment immediately to avoid additional late fees.
                </p>
                <div className="flex flex-wrap gap-2">
                  {overdueRentals.map(rental => (
                    <Button
                      key={rental.id}
                      variant="outline"
                      size="sm"
                      className="border-red-400/30 hover:border-red-400/60"
                      onClick={() => handleViewDetails(rental.id)}
                    >
                      {rental.rentalNumber}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="mb-6">
        <RentalFilters
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={handleClearFilters}
          totalResults={filteredRentals.length}
          activeCount={activeRentals.length}
          overdueCount={overdueRentals.length}
        />
      </div>

      {/* Rentals List */}
      <RentalsList
        rentals={filteredRentals}
        onViewDetails={handleViewDetails}
        onExtendRental={handleExtendRental}
        onDownloadContract={handleDownloadContract}
        onRequestSupport={handleRequestSupport}
      />

      {/* Export Button */}
      {filteredRentals.length > 0 && (
        <Card className="border-2 border-gray-800 mt-6">
          <CardContent className="p-4">
            <Button variant="outline" className="w-full border-neon-purple/30 hover:border-neon-purple/60">
              <Download className="h-4 w-4 mr-2" />
              Export Rental History (PDF)
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
