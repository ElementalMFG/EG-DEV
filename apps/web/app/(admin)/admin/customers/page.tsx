/**
 * Admin Customers Page
 * Phase 2 - Customer Management UI
 * Following shadcn dashboard patterns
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
import { getCurrentUser, requireAdmin } from '@/lib/auth/auth-helpers'
import { createServiceRoleClient } from '@/lib/supabase/server'
import { Plus, Search } from 'lucide-react'
import Link from 'next/link'

export default async function AdminCustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string }>
}) {
  await requireAdmin()
  const { user } = await getCurrentUser()

  const params = await searchParams
  const page = parseInt(params.page || '1')
  const search = params.search || ''
  const limit = 50

  const supabase = createServiceRoleClient()

  let query = supabase
    .from('customers')
    .select('*', { count: 'exact' })

  if (search) {
    query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,company.ilike.%${search}%`)
  }

  const { data: customers, error, count } = await (query as any)
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  const tierColors = {
    retail: 'default',
    pro: 'secondary',
    enterprise: 'default',
    vip: 'default',
  } as const

  const statusColors = {
    active: 'default',
    inactive: 'secondary',
    suspended: 'destructive',
  } as const

  return (
    <DashboardShell user={{ name: user?.email, email: user?.email, isAdmin: true }}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <p className="text-muted-foreground">
            Manage your customer accounts and relationships
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/customers/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Customer
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Customers</CardTitle>
          <CardDescription>
            {count ? `${count} total customers` : 'Loading...'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search customers..."
                className="pl-8"
                defaultValue={search}
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {error && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground">
                      Error loading customers
                    </TableCell>
                  </TableRow>
                )}
                {!error && customers?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground">
                      No customers found
                    </TableCell>
                  </TableRow>
                )}
                {customers?.map((customer: any) => (
                  <TableRow key={customer.id}>
                    <TableCell className="font-medium">{customer.name}</TableCell>
                    <TableCell>{customer.email}</TableCell>
                    <TableCell>{customer.company || '-'}</TableCell>
                    <TableCell>
                      <Badge variant={tierColors[customer.customer_tier as keyof typeof tierColors]}>
                        {customer.customer_tier}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusColors[customer.status as keyof typeof statusColors]}>
                        {customer.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(customer.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/admin/customers/${customer.id}`}>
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
                Showing {(page - 1) * limit + 1} to {Math.min(page * limit, count)} of {count} customers
              </p>
              <div className="flex gap-2">
                {page > 1 && (
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/customers?page=${page - 1}${search ? `&search=${search}` : ''}`}>
                      Previous
                    </Link>
                  </Button>
                )}
                {page * limit < count && (
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/customers?page=${page + 1}${search ? `&search=${search}` : ''}`}>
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
