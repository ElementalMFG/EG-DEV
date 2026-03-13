'use client'

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./card"
import { Button } from "./button"
import { Badge } from "./badge"
import Image from "next/image"
import { Loader2, AlertCircle } from "lucide-react"

interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description: string
  brand?: string
  subcategory?: string
  price?: string
  category: 'audio' | 'lighting' | 'stage' | 'dj' | 'video' | 'rigging' | 'power' | 'effects'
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
  dj: "neon-green",
  video: "neon-blue",
  rigging: "neon-yellow",
  power: "neon-green",
  effects: "neon-cyan"
} as const

const categoryGradients = {
  audio: "gradient-audio",
  lighting: "gradient-lighting",
  stage: "gradient-neon",
  dj: "gradient-neon",
  video: "gradient-audio",
  rigging: "gradient-lighting",
  power: "gradient-neon",
  effects: "gradient-neon"
} as const

export const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  ({
    className,
    title,
    description,
    brand,
    subcategory,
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
    const [imgError, setImgError] = React.useState(false)
    const [imgLoading, setImgLoading] = React.useState(true)

    // Construct a high-quality fallback based on category
    const fallbackImage = `https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80`
    const displayImage = imgError || !image ? fallbackImage : image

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
          "relative overflow-hidden border-2 transition-all duration-300 h-full flex flex-col bg-black/40 backdrop-blur-sm",
          featured && "border-neon-green shadow-neon-green",
          !featured && `border-${categoryColors[category]}/30 hover:border-${categoryColors[category]}/60`,
          isHovered && `shadow-${categoryColors[category]} animate-glow`
        )}>
          {/* Featured Badge */}
          {featured && (
            <div className="absolute top-2 right-2 z-10">
              <Badge variant="default" className="bg-neon-green text-black animate-pulse-neon shadow-neon-green">
                Featured
              </Badge>
            </div>
          )}

          {/* Stock Status */}
          {!inStock && (
            <div className="absolute inset-0 bg-black/70 z-20 flex items-center justify-center backdrop-blur-[2px]">
              <Badge variant="destructive" className="text-lg px-4 py-2 shadow-2xl">
                Out of Stock
              </Badge>
            </div>
          )}

          {/* Image Section */}
          <div className="relative h-56 overflow-hidden shrink-0 bg-black">
            <AnimatePresence>
              {imgLoading && (
                <motion.div 
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center z-20 bg-gray-900"
                >
                  <Loader2 className="h-8 w-8 animate-spin text-neon-cyan opacity-50" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Ambient Blurred Background (Generative Fill Alternative) */}
            <Image
              src={displayImage}
              alt={`${title} ambient background`}
              fill
              className="object-cover opacity-40 blur-xl scale-110 saturate-150"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={featured}
            />

            <motion.div
              className={cn(
                "absolute inset-0 bg-gradient-to-br opacity-30 z-0 mix-blend-overlay",
                `bg-${categoryGradients[category]}`
              )}
              animate={{
                opacity: isHovered ? 0.6 : 0.3
              }}
              transition={{ duration: 0.3 }}
            />

            {/* Main Product Image */}
            <Image
              src={displayImage}
              alt={title}
              fill
              className={cn(
                "object-contain z-10 p-2 transition-transform duration-700 group-hover:scale-105 drop-shadow-2xl",
                imgLoading ? "opacity-0" : "opacity-100"
              )}
              onLoad={() => setImgLoading(false)}
              onError={() => {
                setImgError(true)
                setImgLoading(false)
              }}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={featured}
            />
            
            {imgError && (
              <div className="absolute bottom-2 left-2 z-20">
                <Badge variant="secondary" className="bg-black/50 text-[10px] text-white/50 border-white/10 backdrop-blur-sm">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  Preview Only
                </Badge>
              </div>
            )}
          </div>

          <CardHeader className="pb-2 relative z-10">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <CardTitle className={cn(
                  "text-lg font-bold transition-colors duration-200 line-clamp-1",
                  isHovered && `text-${categoryColors[category]}`
                )}>
                  {title}
                </CardTitle>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  {brand && (
                    <span className="text-xs font-bold text-neon-cyan truncate tracking-wide">{brand}</span>
                  )}
                  {(brand && subcategory) && (
                    <span className="text-[10px] text-muted-foreground opacity-50">•</span>
                  )}
                  {subcategory && (
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest truncate">{subcategory}</span>
                  )}
                </div>
              </div>
              {price && (
                <div className={cn(
                  "text-right font-bold text-xl transition-colors duration-200 ml-2 whitespace-nowrap",
                  isHovered && `text-${categoryColors[category]}`
                )}>
                  {price}
                </div>
              )}
            </div>
          </CardHeader>

          <CardContent className="pt-0 flex-1 flex flex-col justify-between relative z-10">
            <CardDescription className="text-muted-foreground mb-4 line-clamp-2 text-sm leading-relaxed">
              {description}
            </CardDescription>

            <div className="flex gap-2 mt-auto">
              <Button
                variant="neon-outline"
                size="sm"
                className="flex-1 border-white/10 hover:border-white/30 transition-all duration-300"
                onClick={(e) => {
                  e.stopPropagation()
                  onViewDetails?.()
                }}
                disabled={!inStock}
              >
                Details
              </Button>
              {onAddToCart && (
                <Button
                  variant={category === 'audio' ? 'audio' : category === 'lighting' ? 'lighting' : 'neon'}
                  size="sm"
                  className="flex-1 shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation()
                    onAddToCart()
                  }}
                  disabled={!inStock}
                >
                  Book Now
                </Button>
              )}
            </div>
          </CardContent>

          {/* Animated Border Effect */}
          <motion.div
            className={cn(
              "absolute inset-0 border-2 rounded-lg pointer-events-none transition-opacity duration-300",
              `border-${categoryColors[category]}`
            )}
            initial={{ opacity: 0 }}
            animate={{
              opacity: isHovered ? 1 : 0,
            }}
          />
        </Card>
      </motion.div>
    )
  }
)

ProductCard.displayName = "ProductCard"
