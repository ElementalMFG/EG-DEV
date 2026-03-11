/**
 * Admin Orders Management Page
 * Phase 2 - Order Management UI
 * Full type safety with Database schema types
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
import { Search, ShoppingCart, DollarSign, Package, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { Database } from '@/types/database'

type Order = Database['public']['Tables']['orders']['Row']
type OrderStatus = NonNullable<Order['status']>
type PaymentStatus = NonNullable<Order['payment_status']>

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string
    search?: string
    status?: string
    type?: string
  }>
}) {
  await requireAdmin()
  const { user } = await getCurrentUser()

  const params = await searchParams
  const page = parseInt(params.page || '1')
  const search = params.search || ''
  const status = params.status || ''
  const type = params.type || ''
  const limit = 50

  const supabase = createServiceRoleClient()

  let query = supabase
    .from('orders')
    .select(`
      *,
      customer:customers(id, name, email, company)
    `, { count: 'exact' })

  if (search) {
    query = query.or(
      `order_number.ilike.%${search}%,customer.name.ilike.%${search}%,customer.email.ilike.%${search}%`
    )
  }

  if (status) {
    query = query.eq('status', status)
  }

  if (type) {
    query = query.eq('order_type', type)
  }

  const { data: orders, error, count } = await (query as any)
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  // Calculate stats
  const pendingCount = orders?.filter((o: any) => o.status === 'pending').length || 0
  const totalRevenue = orders?.reduce((sum: number, o: any) => sum + (o.total_amount || 0), 0) || 0
  const avgOrderValue = orders?.length ? totalRevenue / orders.length : 0

  const statusColors: Record<OrderStatus, 'default' | 'secondary' | 'destructive'> = {
    pending: 'secondary',
    processing: 'default',
    confirmed: 'default',
    shipped: 'default',
    delivered: 'default',
    completed: 'default',
    cancelled: 'destructive',
    refunded: 'destructive',
  }

  const paymentColors: Record<PaymentStatus, 'default' | 'secondary' | 'destructive'> = {
    pending: 'secondary',
    paid: 'default',
    failed: 'destructive',
    refunded: 'secondary',
    partial: 'secondary',
  }

  return (
    <DashboardShell user={{ name: user?.email, email: user?.email, isAdmin: true }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Order Management</h1>
          <p className="text-muted-foreground">
            Track and manage all customer orders
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{count || 0}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
            <Package className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingCount}</div>
            <p className="text-xs text-muted-foreground">Awaiting processing</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">From all orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${avgOrderValue.toFixed(0)}</div>
            <p className="text-xs text-muted-foreground">Per order</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
          <CardDescription>
            {count ? `${count} total orders` : 'Loading...'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search orders..."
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
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue={type || 'all'}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="sale">Sale</SelectItem>
                <SelectItem value="rental">Rental</SelectItem>
                <SelectItem value="service">Service</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {error && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground">
                      Error loading orders
                    </TableCell>
                  </TableRow>
                )}
                {!error && orders?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground">
                      No orders found
                    </TableCell>
                  </TableRow>
                )}
                {orders?.map((order: any) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-sm">
                      {order.order_number}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{order.customer?.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {order.customer?.email}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="capitalize">{order.order_type}</TableCell>
                    <TableCell>
                      {new Date(order.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell>${order.total_amount?.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={order.payment_status ? paymentColors[order.payment_status as PaymentStatus] : 'default'}>
                        {order.payment_status || 'N/A'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={order.status ? statusColors[order.status as OrderStatus] : 'default'}>
                        {order.status || 'N/A'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/admin/orders/${order.id}`}>
                          View
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {count && count > limit && (
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {(page - 1) * limit + 1} to {Math.min(page * limit, count)} of {count} orders
              </p>
              <div className="flex gap-2">
                {page > 1 && (
                  <Button variant="outline" size="sm" asChild>
                    <Link
                      href={`/admin/orders?page=${page - 1}${search ? `&search=${search}` : ''}${status ? `&status=${status}` : ''}${type ? `&type=${type}` : ''}`}
                    >
                      Previous
                    </Link>
                  </Button>
                )}
                {page * limit < count && (
                  <Button variant="outline" size="sm" asChild>
                    <Link
                      href={`/admin/orders?page=${page + 1}${search ? `&search=${search}` : ''}${status ? `&status=${status}` : ''}${type ? `&type=${type}` : ''}`}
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
