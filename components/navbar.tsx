"use client"

import Image from "next/image"
import Link from "next/link"
import { Search, Menu, User, ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export function Navbar() {
  const { totalItems } = useCart()

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border">
      <div className="flex items-center justify-between px-4 md:px-8 lg:px-16 py-3 md:py-4 gap-4 md:gap-6">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0" aria-label="SweetCraft Studio Accueil">
          <div className="relative w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 ">
            <Image
              src="/images/logo.png"
              alt="SweetCraft Studio"
              fill
              className="object-cover"
              priority
            />
          </div>
        </Link>

        {/* Search Bar */}
        <div className="hidden sm:flex items-center flex-1 max-w-md border border-border rounded-full shadow-sm hover:shadow-md transition-shadow bg-background">
          <button className="px-4 md:px-5 py-2 md:py-3 text-xs md:text-sm font-medium text-foreground border-r border-border">
            Rechercher
          </button>
          <button className="hidden md:block px-4 md:px-5 py-2 md:py-3 text-xs md:text-sm font-medium text-foreground border-r border-border">
            Toute la semaine
          </button>
          <button className="px-4 md:px-5 py-2 md:py-3 text-xs md:text-sm text-muted-foreground flex items-center gap-2 ml-auto">
            <span className="hidden md:inline">Livraison</span>
            <span
              className="flex items-center justify-center w-8 h-8 rounded-full text-card flex-shrink-0"
              style={{ background: "var(--sweetcraft-gradient)" }}
            >
              <Search className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4 ml-auto">
          <Link
            href="/"
            className="hidden lg:block text-sm font-medium text-foreground hover:text-foreground/80 transition-colors whitespace-nowrap"
          >
            Devenir patissier
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border border-border hover:shadow-md transition-shadow flex-shrink-0"
            aria-label="Panier"
          >
            <ShoppingCart className="w-5 h-5 text-foreground" />
            {totalItems > 0 && (
              <span
                className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-[10px] font-bold rounded-full text-white"
                style={{ background: "var(--sweetcraft-gradient)" }}
              >
                {totalItems}
              </span>
            )}
          </Link>

          {/* Menu User */}
          <button
            className="flex items-center gap-2 border border-border rounded-full px-2 md:px-3 py-2 hover:shadow-md transition-shadow flex-shrink-0"
            aria-label="Menu utilisateur"
          >
            <Menu className="w-4 h-4 text-foreground hidden md:block" />
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
              <User className="w-4 h-4 text-muted-foreground" />
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}