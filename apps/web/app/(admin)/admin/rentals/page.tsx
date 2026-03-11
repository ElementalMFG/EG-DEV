/**
 * Admin Rentals Management Page
 * Phase 2 - Rental Management UI
 * Complete schema validation and shadcn standards
 */

import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { getCurrentUser, requireAdmin } from '@/lib/auth/auth-helpers'
import { createServiceRoleClient } from '@/lib/supabase/server'
import { Search, CalendarDays, TrendingUp, Clock } from 'lucide-react'
import Link from 'next/link'
import { Database } from '@/types/database'

// Using rental_reservations table (created for new rental system)
type RentalStatus = 'confirmed' | 'prepared' | 'active' | 'picked_up' | 'returned' | 'late_return' | 'completed' | 'cancelled'

export default async function AdminRentalsPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string
    search?: string
    status?: string
  }>
}) {
  await requireAdmin()
  const { user } = await getCurrentUser()

  const params = await searchParams
  const page = parseInt(params.page || '1')
  const search = params.search || ''
  const status = params.status || ''
  const limit = 50

  const supabase = createServiceRoleClient()

  let query = supabase
    .from('rental_reservations')
    .select(`
      *,
      customer:customers(id, full_name, email),
      equipment:equipment(id, name, category, daily_rate)
    `, { count: 'exact' })

  if (search) {
    query = query.or(
      `customer.name.ilike.%${search}%,customer.email.ilike.%${search}%,equipment.name.ilike.%${search}%`
    )
  }

  if (status) {
    query = query.eq('status', status)
  }

  const { data: rentals, error, count } = await (query as any)
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  // Calculate stats
  const activeCount = rentals?.filter((r: any) => ['confirmed', 'prepared', 'active', 'picked_up'].includes(r.status)).length || 0
  const totalRevenue = rentals?.reduce((sum: number, r: any) => sum + (r.total || 0), 0) || 0
  const avgDuration = rentals?.length
    ? Math.round(rentals.reduce((sum: number, r: any) => {
        const start = new Date(r.rental_start_date)
        const end = new Date(r.rental_end_date)
        const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
        return sum + days
      }, 0) / rentals.length)
    : 0

  const statusColors: Record<RentalStatus, 'default' | 'secondary' | 'destructive'> = {
    confirmed: 'default',
    prepared: 'secondary',
    active: 'default',
    picked_up: 'default',
    returned: 'secondary',
    late_return: 'destructive',
    completed: 'secondary',
    cancelled: 'destructive',
  }

  return (
    <DashboardShell user={{ name: user?.email, email: user?.email, isAdmin: true }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Rental Management</h1>
          <p className="text-muted-foreground">
            Track and manage all equipment rentals
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rentals</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{count || 0}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Rentals</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCount}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">From rentals</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Duration</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgDuration} days</div>
            <p className="text-xs text-muted-foreground">Average rental period</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Rentals</CardTitle>
          <CardDescription>
            {count ? `${count} total rentals` : 'Loading...'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search rentals..."
                className="pl-8"
                defaultValue={search}
              />
            </div>
            <Select defaultValue={status || 'all'}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="prepared">Prepared</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="picked_up">Picked Up</SelectItem>
                <SelectItem value="returned">Returned</SelectItem>
                <SelectItem value="late_return">Late Return</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Equipment</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {error && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground">
                      Error loading rentals
                    </TableCell>
                  </TableRow>
                )}
                {!error && rentals?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground">
                      No rentals found
                    </TableCell>
                  </TableRow>
                )}
                {rentals?.map((rental: any) => {
                  const start = new Date(rental.rental_start_date)
                  const end = new Date(rental.rental_end_date)
                  const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1

                  return (
                  <TableRow key={rental.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{rental.customer?.full_name}</span>
                        <span className="text-sm text-muted-foreground">
                          {rental.customer?.email}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{rental.equipment?.name}</span>
                        <span className="text-sm text-muted-foreground">
                          Qty: {rental.quantity}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {start.toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {end.toLocaleDateString()}
                    </TableCell>
                    <TableCell>{days} days</TableCell>
                    <TableCell>${rental.total?.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={rental.status ? statusColors[rental.status as RentalStatus] : 'default'}>
                        {rental.status || 'N/A'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/admin/rentals/${rental.id}`}>
                          View
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>

          {count && count > limit && (
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {(page - 1) * limit + 1} to {Math.min(page * limit, count)} of {count} rentals
              </p>
              <div className="flex gap-2">
                {page > 1 && (
                  <Button variant="outline" size="sm" asChild>
                    <Link
                      href={`/admin/rentals?page=${page - 1}${search ? `&search=${search}` : ''}${status ? `&status=${status}` : ''}`}
                    >
                      Previous
                    </Link>
                  </Button>
                )}
                {page * limit < count && (
                  <Button variant="outline" size="sm" asChild>
                    <Link
                      href={`/admin/rentals?page=${page + 1}${search ? `&search=${search}` : ''}${status ? `&status=${status}` : ''}`}
                    >
                      Next
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardShell>
  )
}
