"use client"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import {
  Headphones,
  Mic,
  Volume2,
  Camera,
  Lightbulb,
  Settings,
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
  LogOut,
  LayoutDashboard,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import React from "react"
import { useAuth } from "@/lib/auth/auth-provider"
import { useRouter } from "next/navigation"

const audioProducts = [
  {
    title: "Mixing Consoles",
    href: "/products/mixing-consoles",
    description: "Professional digital and analog mixing boards",
    icon: Settings,
  },
  {
    title: "Microphones",
    href: "/products/microphones",
    description: "Studio, live, and wireless microphone systems",
    icon: Mic,
  },
  {
    title: "Speakers & Monitors",
    href: "/products/speakers",
    description: "PA systems, studio monitors, and subwoofers",
    icon: Volume2,
  },
  {
    title: "Headphones",
    href: "/products/headphones",
    description: "Professional monitoring and DJ headphones",
    icon: Headphones,
  },
]

const lightingProducts = [
  {
    title: "LED Fixtures",
    href: "/products/led-fixtures",
    description: "Energy-efficient LED lighting solutions",
    icon: Lightbulb,
  },
  {
    title: "Moving Lights",
    href: "/products/moving-lights",
    description: "Intelligent moving head fixtures",
    icon: Camera,
  },
  {
    title: "Controllers",
    href: "/products/lighting-controllers",
    description: "DMX controllers and lighting consoles",
    icon: Settings,
  },
  {
    title: "Accessories",
    href: "/products/lighting-accessories",
    description: "Cables, clamps, and mounting hardware",
    icon: Settings,
  },
]

const services = [
  {
    title: "System Design",
    href: "/services/system-design",
    description: "Custom audio/visual system design consultation",
  },
  {
    title: "Installation",
    href: "/services/installation",
    description: "Professional installation and setup services",
  },
  {
    title: "Maintenance",
    href: "/services/maintenance",
    description: "Ongoing maintenance and support contracts",
  },
  {
    title: "Training",
    href: "/services/training",
    description: "Equipment training and workshops",
  },
]

interface EGNavigationProps {
  cartItemCount?: number
  wishlistCount?: number
}

export function EGNavigation({ cartItemCount = 0, wishlistCount = 0 }: EGNavigationProps) {
  const { user, customer, signOut, loading } = useAuth()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-neon-green to-neon-blue p-1">
              <div className="flex h-full w-full items-center justify-center rounded-md bg-background">
                <Volume2 className="h-4 w-4 text-neon-green" />
              </div>
            </div>
          </div>
          <span className="font-bold text-xl">
            EG <span className="text-neon-green">Sound & Lighting</span>
          </span>
        </Link>

        {/* Main Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {/* Audio Equipment */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent hover:bg-accent/50 data-[state=open]:bg-accent/50">
                <Volume2 className="mr-2 h-4 w-4" />
                Audio Equipment
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[500px] gap-3 p-4 md:w-[600px] md:grid-cols-2">
                  {audioProducts.map((item) => (
                    <ListItem
                      key={item.title}
                      title={item.title}
                      href={item.href}
                      icon={item.icon}
                    >
                      {item.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Lighting Equipment */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent hover:bg-accent/50 data-[state=open]:bg-accent/50">
                <Lightbulb className="mr-2 h-4 w-4" />
                Lighting Equipment
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[500px] gap-3 p-4 md:w-[600px] md:grid-cols-2">
                  {lightingProducts.map((item) => (
                    <ListItem
                      key={item.title}
                      title={item.title}
                      href={item.href}
                      icon={item.icon}
                    >
                      {item.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Services */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent hover:bg-accent/50 data-[state=open]:bg-accent/50">
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4">
                  {services.map((service) => (
                    <ListItem
                      key={service.title}
                      title={service.title}
                      href={service.href}
                    >
                      {service.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* About */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/about" className={navigationMenuTriggerStyle()}>
                  About
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Contact */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/contact" className={navigationMenuTriggerStyle()}>
                  Contact
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          {/* Search */}
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="h-5 w-5" />
          </Button>

          {/* Wishlist */}
          <Button variant="ghost" size="icon" className="relative">
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs"
              >
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </Badge>
            )}
          </Button>

          {/* Cart */}
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-5 w-5" />
            {cartItemCount > 0 && (
              <Badge
                className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-neon-green p-0 text-xs text-black"
              >
                {cartItemCount > 99 ? "99+" : cartItemCount}
              </Badge>
            )}
          </Button>

          {/* User Account */}
          {user && customer ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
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
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">
                <User className="mr-2 h-4 w-4" />
                Sign In
              </Link>
            </Button>
          )}

          {/* Mobile Menu */}
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </motion.header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & {
    title: string
    icon?: React.ComponentType<{ className?: string }>
  }
>((function ListItemComponent({ className, title, children, icon: Icon, ...props }, ref) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="flex items-center space-x-2">
            {Icon && <Icon className="h-4 w-4 text-neon-green" />}
            <div className="text-sm font-medium leading-none">{title}</div>
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
}))
ListItem.displayName = "ListItem"