'use client'

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "./navigation-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu"
import { Button } from "./button"
import { Badge } from "./badge"
import { ShoppingCart, User, LayoutDashboard, LogOut } from "lucide-react"
import { useCartStore } from "@/stores/cart-store"
import { useAuth } from "@/lib/auth/auth-provider"

const audioProducts = [
  {
    title: "PA Systems",
    href: "/equipment?category=audio",
    description: "Professional PA systems for concerts and events",
  },
  {
    title: "Microphones",
    href: "/equipment?category=audio",
    description: "High-quality wireless and wired microphones",
  },
  {
    title: "Mixers",
    href: "/equipment?category=audio",
    description: "Digital and analog mixing consoles",
  },
  {
    title: "Speakers",
    href: "/equipment?category=audio",
    description: "Studio monitors and live sound speakers",
  },
]

const lightingProducts = [
  {
    title: "LED Fixtures",
    href: "/equipment?category=lighting",
    description: "Energy-efficient LED stage lighting",
  },
  {
    title: "Moving Heads",
    href: "/equipment?category=lighting",
    description: "Intelligent moving head spotlights",
  },
  {
    title: "Control Systems",
    href: "/equipment?category=lighting",
    description: "DMX controllers and lighting consoles",
  },
  {
    title: "Special Effects",
    href: "/equipment?category=lighting",
    description: "Fog machines, lasers, and special effects",
  },
]

const stageProducts = [
  {
    title: "Staging",
    href: "/equipment?category=stage",
    description: "Modular stage platforms and risers",
  },
  {
    title: "Rigging",
    href: "/equipment?category=stage",
    description: "Professional rigging and truss systems",
  },
  {
    title: "Curtains & Drapes",
    href: "/equipment?category=stage",
    description: "Stage curtains and backdrop systems",
  },
]

export function EGNavigation() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const { openCart, getItemCount } = useCartStore()
  const itemCount = getItemCount()
  const { user, customer, signOut } = useAuth()

  // Debug logging
  React.useEffect(() => {
    console.log('[EGNavigation] Auth state:', {
      hasUser: !!user,
      hasCustomer: !!customer,
      customerName: customer?.first_name
    })
  }, [user, customer])

  const handleSignOut = async () => {
    await signOut()
  }

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-neon-green/20 shadow-professional"
          : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <motion.div
              className="w-8 h-8 bg-gradient-neon rounded-lg flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-black font-bold text-sm">EG</span>
            </motion.div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none group-hover:text-neon-green transition-colors">
                EG Sound & Lighting
              </span>
              <span className="text-xs text-muted-foreground">
                Professional A/V Solutions
              </span>
            </div>
          </Link>

          {/* Navigation Menu */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              {/* Audio Products */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="hover:text-neon-purple">
                  Audio Equipment
                  <Badge variant="outline" className="ml-2 text-xs border-neon-purple text-neon-purple">
                    New
                  </Badge>
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[500px] grid-cols-2">
                    <div className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-audio p-6 no-underline outline-none focus:shadow-md"
                          href="/equipment?category=audio"
                        >
                          <div className="mb-2 mt-4 text-lg font-medium text-white">
                            Audio Equipment
                          </div>
                          <p className="text-sm leading-tight text-white/90">
                            Professional audio solutions for any venue or event size.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                    {audioProducts.map((product) => (
                      <ListItem
                        key={product.title}
                        title={product.title}
                        href={product.href}
                        className="hover:bg-neon-purple/10"
                      >
                        {product.description}
                      </ListItem>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Lighting Products */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="hover:text-neon-orange">
                  Lighting Systems
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[500px] grid-cols-2">
                    <div className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-lighting p-6 no-underline outline-none focus:shadow-md"
                          href="/equipment?category=lighting"
                        >
                          <div className="mb-2 mt-4 text-lg font-medium text-black">
                            Lighting Systems
                          </div>
                          <p className="text-sm leading-tight text-black/80">
                            Illumination solutions from intimate venues to large festivals.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                    {lightingProducts.map((product) => (
                      <ListItem
                        key={product.title}
                        title={product.title}
                        href={product.href}
                        className="hover:bg-neon-orange/10"
                      >
                        {product.description}
                      </ListItem>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Stage & DJ */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="hover:text-neon-blue">
                  Stage & DJ
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px]">
                    {stageProducts.map((product) => (
                      <ListItem
                        key={product.title}
                        title={product.title}
                        href={product.href}
                        className="hover:bg-neon-blue/10"
                      >
                        {product.description}
                      </ListItem>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Services */}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/equipment-services" className={cn(navigationMenuTriggerStyle(), "hover:text-neon-green")}>
                    Services
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Contact */}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/contact" className={cn(navigationMenuTriggerStyle(), "hover:text-neon-green")}>
                    Contact
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-2">
            {/* Cart Icon */}
            <Button
              variant="ghost"
              size="sm"
              className="relative hover:text-neon-cyan"
              onClick={openCart}
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-neon-cyan text-black text-xs">
                  {itemCount}
                </Badge>
              )}
            </Button>

            {user && customer ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:text-neon-cyan">
                    <User className="h-4 w-4 mr-2" />
                    {customer.first_name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {customer.first_name} {customer.last_name}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {customer.email}
                      </p>
                      <Badge variant="secondary" className="mt-1 w-fit text-xs">
                        {customer.customer_tier}
                      </Badge>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/customer/dashboard" className="cursor-pointer">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/customer/profile" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-red-500">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="hover:text-neon-cyan">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button variant="neon" size="sm" className="animate-pulse-neon">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { title: string }
>(({ className, title, children, href, ...props }, ref) => {
  return (
    <NavigationMenuLink asChild>
      <Link
        ref={ref}
        href={href || "#"}
        className={cn(
          "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
          className
        )}
        {...props}
      >
        <div className="text-sm font-medium leading-none">{title}</div>
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
          {children}
        </p>
      </Link>
    </NavigationMenuLink>
  )
})
ListItem.displayName = "ListItem"