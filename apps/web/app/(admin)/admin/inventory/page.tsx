/**
 * Admin Equipment Management Page
 * Phase 2 - Equipment Management UI
 * Following shadcn dashboard standards with full schema validation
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
import { Plus, Search, Package2 } from 'lucide-react'
import Link from 'next/link'
import { Database } from '@/types/database'

type Equipment = Database['public']['Tables']['equipment']['Row']
type EquipmentStatus = Equipment['availability_status']
type EquipmentCondition = Equipment['condition_rating']

export default async function AdminEquipmentPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string
    search?: string
    status?: string
    category?: string
  }>
}) {
  await requireAdmin()
  const { user } = await getCurrentUser()

  const params = await searchParams
  const page = parseInt(params.page || '1')
  const search = params.search || ''
  const status = params.status || ''
  const category = params.category || ''
  const limit = 50

  const supabase = createServiceRoleClient()

  let query = supabase
    .from('equipment')
    .select('*', { count: 'exact' })

  if (search) {
    query = query.or(
      `name.ilike.%${search}%,sku.ilike.%${search}%,manufacturer.ilike.%${search}%,description.ilike.%${search}%`
    )
  }

  if (status) {
    query = query.eq('availability_status', status)
  }

  if (category) {
    query = query.eq('category_id', category)
  }

  const { data: equipment, error, count } = await (query as any)
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  // Get categories for filter
  const { data: categories } = await (supabase
    .from('equipment_categories')
    .select('id, name')
    .order('name') as any)

  const statusColors: Record<string, 'default' | 'secondary' | 'destructive'> = {
    available: 'default',
    rented: 'secondary',
    maintenance: 'destructive',
    retired: 'secondary',
  }

  const conditionColors: Record<string, 'default' | 'secondary' | 'destructive'> = {
    excellent: 'default',
    good: 'default',
    fair: 'secondary',
    poor: 'destructive',
    needs_repair: 'destructive',
  }

  return (
    <DashboardShell user={{ name: user?.email, email: user?.email, isAdmin: true }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Equipment Management</h1>
          <p className="text-muted-foreground">
            Manage your rental inventory and equipment catalog
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/equipment/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Equipment
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{count || 0}</div>
            <p className="text-xs text-muted-foreground">Equipment in system</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
            <Package2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {equipment?.filter((e: Equipment) => e.availability_status === 'available').length || 0}
            </div>
            <p className="text-xs text-muted-foreground">Ready to rent</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rented</CardTitle>
            <Package2 className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {equipment?.filter((e: Equipment) => e.availability_status === 'rented').length || 0}
            </div>
            <p className="text-xs text-muted-foreground">Currently out</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
            <Package2 className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {equipment?.filter((e: Equipment) => e.availability_status === 'maintenance').length || 0}
            </div>
            <p className="text-xs text-muted-foreground">Needs attention</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Equipment</CardTitle>
          <CardDescription>
            {count ? `${count} total items` : 'Loading...'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search equipment..."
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
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="rented">Rented</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="retired">Retired</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue={category || 'all'}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories?.map((cat: any) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Daily Rate</TableHead>
                  <TableHead>Qty Available</TableHead>
                  <TableHead>Condition</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {error && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground">
                      Error loading equipment
                    </TableCell>
                  </TableRow>
                )}
                {!error && equipment?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground">
                      No equipment found
                    </TableCell>
                  </TableRow>
                )}
                {equipment?.map((item: Equipment) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.category || '-'}</TableCell>
                    <TableCell>${item.rental_price_daily}</TableCell>
                    <TableCell>
                      {item.available_quantity} / {item.total_quantity}
                    </TableCell>
                    <TableCell>
                      <Badge variant={conditionColors[item.condition_rating as keyof typeof conditionColors] || 'default'}>
                        {item.condition_rating || 'N/A'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusColors[item.availability_status as keyof typeof statusColors] || 'default'}>
                        {item.availability_status || 'N/A'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/admin/equipment/${item.id}`}>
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
                Showing {(page - 1) * limit + 1} to {Math.min(page * limit, count)} of {count} items
              </p>
              <div className="flex gap-2">
                {page > 1 && (
                  <Button variant="outline" size="sm" asChild>
                    <Link
                      href={`/admin/equipment?page=${page - 1}${search ? `&search=${search}` : ''}${status ? `&status=${status}` : ''}${category ? `&category=${category}` : ''}`}
                    >
                      Previous
                    </Link>
                  </Button>
                )}
                {page * limit < count && (
                  <Button variant="outline" size="sm" asChild>
                    <Link
                      href={`/admin/equipment?page=${page + 1}${search ? `&search=${search}` : ''}${status ? `&status=${status}` : ''}${category ? `&category=${category}` : ''}`}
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
