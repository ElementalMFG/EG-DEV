"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Heart, ShoppingCart, Star, Volume2 } from "lucide-react"
import Image from "next/image"

interface ProductCardProps {
  product: {
    id: string
    name: string
    category: string
    price: number
    originalPrice?: number
    rating: number
    reviewCount: number
    imageUrl: string
    isNew?: boolean
    isOnSale?: boolean
    inStock: boolean
    features: string[]
  }
  onAddToCart?: (productId: string) => void
  onAddToWishlist?: (productId: string) => void
}

export function ProductCard({ product, onAddToCart, onAddToWishlist }: ProductCardProps) {
  const handleAddToCart = () => {
    onAddToCart?.(product.id)
  }

  const handleAddToWishlist = () => {
    onAddToWishlist?.(product.id)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
      whileTap={{ scale: 0.98 }}
      className="group"
    >
      <Card className="overflow-hidden border border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-neon-green/30 hover:shadow-lg hover:shadow-neon-green/10">
        <CardHeader className="relative p-0">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Badges */}
            <div className="absolute left-3 top-3 flex flex-col gap-2">
              {product.isNew && (
                <Badge className="bg-neon-green/90 text-black font-semibold">
                  NEW
                </Badge>
              )}
              {product.isOnSale && discount > 0 && (
                <Badge variant="destructive" className="bg-red-500/90">
                  -{discount}%
                </Badge>
              )}
              {!product.inStock && (
                <Badge variant="outline" className="bg-muted/90">
                  Out of Stock
                </Badge>
              )}
            </div>

            {/* Wishlist Button */}
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-3 top-3 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-background/90 hover:text-neon-green"
              onClick={handleAddToWishlist}
            >
              <Heart className="h-5 w-5" />
            </Button>

            {/* Audio Category Indicator */}
            {product.category.toLowerCase().includes('audio') && (
              <div className="absolute bottom-3 right-3">
                <Volume2 className="h-6 w-6 text-neon-green drop-shadow-md" />
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-4">
          <div className="space-y-3">
            {/* Category */}
            <p className="text-sm text-muted-foreground uppercase tracking-wide">
              {product.category}
            </p>

            {/* Product Name */}
            <CardTitle className="line-clamp-2 text-lg leading-tight group-hover:text-neon-green transition-colors">
              {product.name}
            </CardTitle>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount})
              </span>
            </div>

            {/* Key Features */}
            <div className="space-y-1">
              {product.features.slice(0, 2).map((feature, index) => (
                <p key={index} className="text-sm text-muted-foreground">
                  • {feature}
                </p>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-neon-green">
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button
            className="w-full bg-neon-green text-black hover:bg-neon-green/90 font-semibold"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}