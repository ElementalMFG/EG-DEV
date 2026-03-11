"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import {
  Search,
  Filter,
  Download,
  Eye,
  ShoppingCart,
  Star,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react"
import { useState, useMemo } from "react"
import Image from "next/image"

interface Product {
  id: string
  name: string
  sku: string
  category: string
  brand: string
  price: number
  originalPrice?: number
  inStock: boolean
  stockLevel: number
  rating: number
  reviewCount: number
  imageUrl: string
  isNew?: boolean
  isBestseller?: boolean
  specifications: {
    [key: string]: string
  }
}

interface ProductTableProps {
  products: Product[]
  onViewProduct?: (productId: string) => void
  onAddToCart?: (productId: string) => void
  showActions?: boolean
  variant?: "default" | "compact"
}

export function ProductTable({
  products,
  onViewProduct,
  onAddToCart,
  showActions = true,
  variant = "default"
}: ProductTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [sortBy, setSortBy] = useState<"name" | "price" | "rating" | "stock">("name")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  // Get unique categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map(p => p.category)))
    return ["all", ...cats]
  }, [products])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.brand.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })

    // Sort products
    filtered.sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name)
          break
        case "price":
          comparison = a.price - b.price
          break
        case "rating":
          comparison = a.rating - b.rating
          break
        case "stock":
          comparison = a.stockLevel - b.stockLevel
          break
      }
      return sortOrder === "desc" ? -comparison : comparison
    })

    return filtered
  }, [products, searchTerm, selectedCategory, sortBy, sortOrder])

  const handleSort = (column: typeof sortBy) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(column)
      setSortOrder("asc")
    }
  }

  const getSortIcon = (column: typeof sortBy) => {
    if (sortBy !== column) return <Minus className="h-4 w-4 opacity-30" />
    return sortOrder === "asc" ?
      <TrendingUp className="h-4 w-4 text-neon-green" /> :
      <TrendingDown className="h-4 w-4 text-neon-green" />
  }

  const getStockBadge = (product: Product) => {
    if (!product.inStock) {
      return <Badge variant="destructive">Out of Stock</Badge>
    }
    if (product.stockLevel < 5) {
      return <Badge variant="outline" className="text-yellow-500 border-yellow-500">Low Stock</Badge>
    }
    return <Badge className="bg-green-500/10 text-green-500 border-green-500">In Stock</Badge>
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-neon-green">Product Catalog</CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Search and Category Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products, SKU, or brand..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === "all" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="rounded-md border border-border/50">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50">
                <TableHead>Product</TableHead>
                <TableHead
                  className="cursor-pointer hover:text-neon-green transition-colors"
                  onClick={() => handleSort("name")}
                >
                  <div className="flex items-center space-x-1">
                    <span>Name</span>
                    {getSortIcon("name")}
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:text-neon-green transition-colors"
                  onClick={() => handleSort("price")}
                >
                  <div className="flex items-center space-x-1">
                    <span>Price</span>
                    {getSortIcon("price")}
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:text-neon-green transition-colors"
                  onClick={() => handleSort("rating")}
                >
                  <div className="flex items-center space-x-1">
                    <span>Rating</span>
                    {getSortIcon("rating")}
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:text-neon-green transition-colors"
                  onClick={() => handleSort("stock")}
                >
                  <div className="flex items-center space-x-1">
                    <span>Stock</span>
                    {getSortIcon("stock")}
                  </div>
                </TableHead>
                {showActions && <TableHead>Actions</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product, index) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className="border-border/50 hover:bg-accent/50 transition-colors"
                >
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="relative h-12 w-12 overflow-hidden rounded-lg">
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{product.sku}</p>
                        <div className="flex items-center space-x-2">
                          {product.isNew && (
                            <Badge className="bg-neon-green/90 text-black text-xs">NEW</Badge>
                          )}
                          {product.isBestseller && (
                            <Badge variant="outline" className="text-yellow-500 border-yellow-500 text-xs">
                              BESTSELLER
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-neon-green">
                        ${product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">
                        ({product.reviewCount})
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="space-y-1">
                      {getStockBadge(product)}
                      {product.inStock && (
                        <p className="text-xs text-muted-foreground">
                          {product.stockLevel} units
                        </p>
                      )}
                    </div>
                  </TableCell>

                  {showActions && (
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onViewProduct?.(product.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onAddToCart?.(product.id)}
                          disabled={!product.inStock}
                          className="text-neon-green hover:text-neon-green/80"
                        >
                          <ShoppingCart className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  )}
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-8 text-center">
            <p className="text-muted-foreground">No products found matching your criteria.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}