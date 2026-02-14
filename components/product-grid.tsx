"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { products, formatCFA } from "@/lib/products"

interface ProductGridProps {
  selectedCategory: string
}

export function ProductGrid({ selectedCategory }: ProductGridProps) {
  const [favorites, setFavorites] = useState<Set<number>>(new Set())

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const filtered =
    selectedCategory === "Populaire"
      ? products
      : products.filter((p) => p.category === selectedCategory)

  const displayProducts = filtered.length > 0 ? filtered : products

  return (
    <main className="px-6 md:px-10 lg:px-20 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {displayProducts.map((product) => (
          <article key={product.id} className="group">
            <Link href={`/product/${product.id}`}>
              {/* Image Container */}
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                />
                {/* Favorite Button */}
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    toggleFavorite(product.id)
                  }}
                  className="absolute top-3 right-3 p-1.5"
                  aria-label={
                    favorites.has(product.id)
                      ? `Retirer ${product.name} des favoris`
                      : `Ajouter ${product.name} aux favoris`
                  }
                >
                  <Heart
                    className={`w-6 h-6 drop-shadow-md transition-colors ${
                      favorites.has(product.id)
                        ? "fill-[var(--sweetcraft-pink)] text-[var(--sweetcraft-pink)]"
                        : "fill-black/30 text-white stroke-2"
                    }`}
                  />
                </button>
              </div>

              {/* Product Info */}
              <div className="flex flex-col gap-0.5">
                <h3 className="text-sm font-semibold text-foreground truncate">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">{product.location}</p>
                <span
                  className="text-xs font-medium"
                  style={{ color: "var(--sweetcraft-pink)" }}
                >
                  {product.tag}
                </span>
                <p className="text-sm font-semibold text-foreground mt-1">
                  {formatCFA(product.price)}{" "}
                  <span className="font-normal text-muted-foreground">/ piece</span>
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </main>
  )
}
