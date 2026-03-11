'use client'

import * as React from "react"
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { motion } from "framer-motion"
import {
  ArrowUpDown,
  ChevronDown,
  MoreHorizontal,
  Search,
  Filter,
  Download,
  Eye,
  EyeOff,
  Settings2,
  Trash2,
  Edit,
  Package,
  Volume2,
  Zap,
  Music,
  Calendar,
  DollarSign
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Equipment data type matching our database schema
type Equipment = {
  id: string
  name: string
  category: "audio" | "lighting" | "stage" | "dj"
  brand: string
  model: string
  dailyPrice: number
  weeklyPrice: number
  status: "available" | "rented" | "maintenance" | "retired"
  location: string
  quantity: number
  lastMaintenance: string
  nextMaintenance: string
  rating: number
  image?: string
}

const sampleEquipment: Equipment[] = [
  {
    id: "EQ001",
    name: "Yamaha QL5 Digital Mixer",
    category: "audio",
    brand: "Yamaha",
    model: "QL5",
    dailyPrice: 350,
    weeklyPrice: 1800,
    status: "available",
    location: "Warehouse A",
    quantity: 2,
    lastMaintenance: "2024-01-01",
    nextMaintenance: "2024-07-01",
    rating: 4.9,
    image: "/equipment/yamaha-ql5.jpg"
  },
  {
    id: "EQ002",
    name: "Chauvet Rogue R2X Wash",
    category: "lighting",
    brand: "Chauvet",
    model: "Rogue R2X Wash",
    dailyPrice: 125,
    weeklyPrice: 650,
    status: "rented",
    location: "Event Site",
    quantity: 8,
    lastMaintenance: "2023-12-15",
    nextMaintenance: "2024-06-15",
    rating: 4.7,
    image: "/equipment/chauvet-rogue.jpg"
  },
  {
    id: "EQ003",
    name: "Pioneer CDJ-3000",
    category: "dj",
    brand: "Pioneer",
    model: "CDJ-3000",
    dailyPrice: 200,
    weeklyPrice: 1000,
    status: "maintenance",
    location: "Service Center",
    quantity: 4,
    lastMaintenance: "2024-01-10",
    nextMaintenance: "2024-04-10",
    rating: 4.8,
    image: "/equipment/pioneer-cdj3000.jpg"
  },
  {
    id: "EQ004",
    name: "Staging Concepts Platform",
    category: "stage",
    brand: "Staging Concepts",
    model: "SC-4x8",
    dailyPrice: 75,
    weeklyPrice: 350,
    status: "available",
    location: "Warehouse B",
    quantity: 12,
    lastMaintenance: "2023-11-20",
    nextMaintenance: "2024-05-20",
    rating: 4.5,
    image: "/equipment/staging-platform.jpg"
  },
  {
    id: "EQ005",
    name: "L-Acoustics K2 Line Array",
    category: "audio",
    brand: "L-Acoustics",
    model: "K2",
    dailyPrice: 450,
    weeklyPrice: 2300,
    status: "available",
    location: "Warehouse A",
    quantity: 6,
    lastMaintenance: "2024-01-05",
    nextMaintenance: "2024-07-05",
    rating: 5.0,
    image: "/equipment/lacoustics-k2.jpg"
  }
]

const categoryConfig = {
  audio: { icon: Volume2, color: "neon-purple", label: "Audio" },
  lighting: { icon: Zap, color: "neon-orange", label: "Lighting" },
  stage: { icon: Package, color: "neon-blue", label: "Stage" },
  dj: { icon: Music, color: "neon-green", label: "DJ" }
}

const statusConfig = {
  available: { color: "neon-green", label: "Available" },
  rented: { color: "neon-orange", label: "Rented" },
  maintenance: { color: "destructive", label: "Maintenance" },
  retired: { color: "muted", label: "Retired" }
}

export const columns: ColumnDef<Equipment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="border-neon-green/50 data-[state=checked]:bg-neon-green data-[state=checked]:text-black"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="border-neon-green/50 data-[state=checked]:bg-neon-green data-[state=checked]:text-black"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-neon-green/10 hover:text-neon-green"
        >
          Equipment
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const equipment = row.original
      const CategoryIcon = categoryConfig[equipment.category].icon
      return (
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={equipment.image} alt={equipment.name} />
            <AvatarFallback className={cn(
              "text-black",
              `bg-${categoryConfig[equipment.category].color}/20`
            )}>
              <CategoryIcon className="w-4 h-4" />
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{equipment.name}</div>
            <div className="text-sm text-muted-foreground">
              {equipment.brand} {equipment.model}
            </div>
            <div className="text-xs text-muted-foreground">ID: {equipment.id}</div>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: "category",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-neon-green/10 hover:text-neon-green"
        >
          Category
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const category = row.getValue("category") as keyof typeof categoryConfig
      const config = categoryConfig[category]
      const Icon = config.icon
      return (
        <Badge
          variant="outline"
          className={cn(
            "border-current",
            `text-${config.color} border-${config.color}/50`
          )}
        >
          <Icon className="w-3 h-3 mr-1" />
          {config.label}
        </Badge>
      )
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-neon-green/10 hover:text-neon-green"
        >
          Status
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const status = row.getValue("status") as keyof typeof statusConfig
      const config = statusConfig[status]
      return (
        <Badge
          variant={status === "available" ? "default" : status === "rented" ? "secondary" : "destructive"}
          className={cn(
            status === "available" && `bg-${config.color} text-black`,
            status === "rented" && `bg-${config.color} text-black`
          )}
        >
          {config.label}
        </Badge>
      )
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "dailyPrice",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-neon-green/10 hover:text-neon-green"
        >
          Daily Price
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("dailyPrice"))
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)

      return (
        <div className="text-right font-medium">
          <div className="text-neon-green">{formatted}</div>
          <div className="text-xs text-muted-foreground">
            ${row.original.weeklyPrice}/week
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: "quantity",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-neon-green/10 hover:text-neon-green"
        >
          Qty
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const quantity = row.getValue("quantity") as number
      return (
        <div className="text-center">
          <span className="font-medium">{quantity}</span>
          <div className="text-xs text-muted-foreground">units</div>
        </div>
      )
    },
  },
  {
    accessorKey: "location",
    header: "Location",
    cell: ({ row }) => {
      return (
        <div className="text-sm">
          <div>{row.getValue("location")}</div>
          <div className="text-xs text-muted-foreground">
            Rating: {row.original.rating}/5.0
          </div>
        </div>
      )
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const equipment = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 hover:bg-neon-green/10"
            >
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="border-neon-green/20">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(equipment.id)}
              className="hover:bg-neon-green/10"
            >
              Copy equipment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="hover:bg-neon-blue/10">
              <Edit className="w-4 h-4 mr-2" />
              Edit equipment
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-neon-purple/10">
              <Calendar className="w-4 h-4 mr-2" />
              View bookings
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-destructive/10 text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete equipment
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

interface EnhancedDataTableProps {
  data?: Equipment[]
}

export function EnhancedDataTable({ data = sampleEquipment }: EnhancedDataTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  return (
    <Card className="border-2 border-neon-green/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold">Equipment Inventory</CardTitle>
            <CardDescription>
              Manage your audio, lighting, and stage equipment
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hover:bg-neon-green/10">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="neon" size="sm">
              <Package className="h-4 w-4 mr-2" />
              Add Equipment
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search equipment..."
                value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
                onChange={(event) =>
                  table.getColumn("name")?.setFilterValue(event.target.value)
                }
                className="pl-10 max-w-sm bg-background/50 border-neon-green/30 focus:border-neon-green"
              />
            </div>

            {/* Category Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="hover:bg-neon-green/10">
                  <Filter className="h-4 w-4 mr-2" />
                  Category
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="border-neon-green/20">
                <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {Object.entries(categoryConfig).map(([key, config]) => {
                  const Icon = config.icon
                  return (
                    <DropdownMenuCheckboxItem
                      key={key}
                      className="hover:bg-neon-green/10"
                      checked={(table.getColumn("category")?.getFilterValue() as string[])?.includes(key)}
                      onCheckedChange={(checked) => {
                        const current = (table.getColumn("category")?.getFilterValue() as string[]) || []
                        const updated = checked
                          ? [...current, key]
                          : current.filter((item) => item !== key)
                        table.getColumn("category")?.setFilterValue(updated.length ? updated : undefined)
                      }}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {config.label}
                    </DropdownMenuCheckboxItem>
                  )
                })}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Status Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="hover:bg-neon-green/10">
                  Status
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="border-neon-green/20">
                <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {Object.entries(statusConfig).map(([key, config]) => (
                  <DropdownMenuCheckboxItem
                    key={key}
                    className="hover:bg-neon-green/10"
                    checked={(table.getColumn("status")?.getFilterValue() as string[])?.includes(key)}
                    onCheckedChange={(checked) => {
                      const current = (table.getColumn("status")?.getFilterValue() as string[]) || []
                      const updated = checked
                        ? [...current, key]
                        : current.filter((item) => item !== key)
                      table.getColumn("status")?.setFilterValue(updated.length ? updated : undefined)
                    }}
                  >
                    {config.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Column Visibility */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="hover:bg-neon-green/10"
              >
                <Settings2 className="h-4 w-4 mr-2" />
                View
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="border-neon-green/20">
              <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize hover:bg-neon-green/10"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) =>
                        column.toggleVisibility(!!value)
                      }
                    >
                      {column.id}
                    </DropdownMenuCheckboxItem>
                  )
                })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Selected Items Info */}
        {Object.keys(rowSelection).length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex items-center justify-between p-3 bg-neon-green/10 rounded-lg border border-neon-green/30"
          >
            <div className="text-sm font-medium">
              {Object.keys(rowSelection).length} of {table.getFilteredRowModel().rows.length} row(s) selected
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="hover:bg-neon-blue/10">
                Bulk Edit
              </Button>
              <Button size="sm" variant="outline" className="hover:bg-neon-orange/10">
                Export Selected
              </Button>
              <Button size="sm" variant="outline" className="hover:bg-destructive/10 text-destructive">
                Delete Selected
              </Button>
            </div>
          </motion.div>
        )}

        {/* Table */}
        <div className="rounded-md border border-neon-green/20 overflow-hidden">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="border-b border-neon-green/20 hover:bg-neon-green/5">
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id} className="text-neon-green">
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    )
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row, index) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      "border-b border-neon-green/10 hover:bg-neon-green/5 transition-colors",
                      row.getIsSelected() && "bg-neon-green/10"
                    )}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </motion.tr>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No equipment found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between space-x-2">
          <div className="text-sm text-muted-foreground">
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} row(s) selected.
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="hover:bg-neon-green/10"
            >
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: table.getPageCount() }, (_, i) => (
                <Button
                  key={i}
                  variant={table.getState().pagination.pageIndex === i ? "default" : "outline"}
                  size="sm"
                  onClick={() => table.setPageIndex(i)}
                  className={cn(
                    "w-8 h-8 p-0",
                    table.getState().pagination.pageIndex === i
                      ? "bg-neon-green text-black"
                      : "hover:bg-neon-green/10"
                  )}
                >
                  {i + 1}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="hover:bg-neon-green/10"
            >
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}