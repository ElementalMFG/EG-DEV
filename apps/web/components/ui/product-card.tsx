'use client'

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./card"
import { Button } from "./button"
import { Badge } from "./badge"

interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description: string
  price?: string
  category: 'audio' | 'lighting' | 'stage' | 'dj'
  image?: string
  inStock?: boolean
  featured?: boolean
  onAddToCart?: () => void
  onViewDetails?: () => void
}

const categoryColors = {
  audio: "neon-purple",
  lighting: "neon-orange",
  stage: "neon-blue",
  dj: "neon-green"
} as const

const categoryGradients = {
  audio: "gradient-audio",
  lighting: "gradient-lighting",
  stage: "gradient-neon",
  dj: "gradient-neon"
} as const

export const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  ({
    className,
    title,
    description,
    price,
    category,
    image,
    inStock = true,
    featured = false,
    onAddToCart,
    onViewDetails,
    ...props
  }, ref) => {
    const [isHovered, setIsHovered] = React.useState(false)

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{
          scale: 1.02,
          y: -5,
          transition: { duration: 0.2 }
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className={cn("group cursor-pointer", className)}
      >
        <Card className={cn(
          "relative overflow-hidden border-2 transition-all duration-300",
          featured && "border-neon-green shadow-neon-green",
          !featured && `border-${categoryColors[category]}/30 hover:border-${categoryColors[category]}/60`,
          isHovered && `shadow-${categoryColors[category]} animate-glow`
        )}>
          {/* Featured Badge */}
          {featured && (
            <div className="absolute top-2 right-2 z-10">
              <Badge variant="default" className="bg-neon-green text-black animate-pulse-neon">
                Featured
              </Badge>
            </div>
          )}

          {/* Stock Status */}
          {!inStock && (
            <div className="absolute inset-0 bg-black/50 z-20 flex items-center justify-center">
              <Badge variant="destructive" className="text-lg px-4 py-2">
                Out of Stock
              </Badge>
            </div>
          )}

          {/* Image Section */}
          {image && (
            <div className="relative h-48 overflow-hidden">
              <motion.div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-20",
                  `bg-${categoryGradients[category]}`
                )}
                animate={{
                  opacity: isHovered ? 0.4 : 0.2
                }}
                transition={{ duration: 0.3 }}
              />
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          )}

          <CardHeader className="pb-2">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className={cn(
                  "text-lg font-bold transition-colors duration-200",
                  isHovered && `text-${categoryColors[category]}`
                )}>
                  {title}
                </CardTitle>
                <Badge
                  variant="outline"
                  className={cn(
                    "mt-1 text-xs capitalize border-current",
                    `text-${categoryColors[category]} border-${categoryColors[category]}/50`
                  )}
                >
                  {category}
                </Badge>
              </div>
              {price && (
                <div className={cn(
                  "text-right font-bold text-lg transition-colors duration-200",
                  isHovered && `text-${categoryColors[category]}`
                )}>
                  {price}
                </div>
              )}
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            <CardDescription className="text-muted-foreground mb-4 line-clamp-2">
              {description}
            </CardDescription>

            <div className="flex gap-2">
              <Button
                variant="neon-outline"
                size="sm"
                className="flex-1"
                onClick={onViewDetails}
                disabled={!inStock}
              >
                View Details
              </Button>
              {onAddToCart && (
                <Button
                  variant={category === 'audio' ? 'audio' : category === 'lighting' ? 'lighting' : 'neon'}
                  size="sm"
                  className="flex-1"
                  onClick={onAddToCart}
                  disabled={!inStock}
                >
                  Add to Cart
                </Button>
              )}
            </div>
          </CardContent>

          {/* Animated Border Effect */}
          <motion.div
            className={cn(
              "absolute inset-0 border-2 rounded-lg pointer-events-none",
              `border-${categoryColors[category]}`
            )}
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: isHovered ? [0, 0.6, 0] : 0,
              scale: isHovered ? [1, 1.02, 1] : 1
            }}
            transition={{
              duration: 1.5,
              repeat: isHovered ? Infinity : 0,
              ease: "easeInOut"
            }}
          />
        </Card>
      </motion.div>
    )
  }
)

ProductCard.displayName = "ProductCard"