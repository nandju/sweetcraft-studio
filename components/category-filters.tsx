"use client"

import { useRef, useState } from "react"
import {
  Flame,
  Cake,
  Croissant,
  Cookie,
  Cherry,
  Candy,
  IceCreamCone,
  ChefHat,
  Heart,
  Sparkles,
  Coffee,
  Wheat,
  Star,
  CakeSlice,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const categories = [
  { name: "Populaire", icon: Flame },
  { name: "Gateaux", icon: Cake },
  { name: "Croissants", icon: Croissant },
  { name: "Cookies", icon: Cookie },
  { name: "Tartes", icon: Cherry },
  { name: "Chocolats", icon: Candy },
  { name: "Glaces", icon: IceCreamCone },
  { name: "Artisan", icon: ChefHat },
  { name: "Mariage", icon: Heart },
  { name: "Saison", icon: Sparkles },
  { name: "Cafe", icon: Coffee },
  { name: "Pains", icon: Wheat },
  { name: "Premium", icon: Star },
  { name: "Parts", icon: CakeSlice },
]

interface CategoryFiltersProps {
  selected: string
  onSelect: (category: string) => void
}

export function CategoryFilters({ selected, onSelect }: CategoryFiltersProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollState = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = direction === "left" ? -300 : 300
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" })
      setTimeout(updateScrollState, 350)
    }
  }

  return (
    <div className="relative border-b border-border bg-card">
      <div className="px-6 md:px-10 lg:px-20 py-4">
        <div className="relative flex items-center">
          {/* Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 z-10 flex items-center justify-center w-8 h-8 rounded-full border border-border bg-card shadow-sm hover:shadow-md transition-shadow"
              aria-label="Defiler a gauche"
            >
              <ChevronLeft className="w-4 h-4 text-foreground" />
            </button>
          )}

          {/* Scrollable Categories */}
          <div
            ref={scrollRef}
            onScroll={updateScrollState}
            className="flex items-center gap-8 overflow-x-auto hide-scrollbar px-2"
          >
            {categories.map((cat) => {
              const Icon = cat.icon
              const isActive = selected === cat.name
              return (
                <button
                  key={cat.name}
                  onClick={() => onSelect(cat.name)}
                  className={`flex flex-col items-center gap-2 min-w-fit pb-2 border-b-2 transition-all ${
                    isActive
                      ? "border-foreground opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100 hover:border-border"
                  }`}
                >
                  <Icon
                    className="w-6 h-6"
                    style={isActive ? { color: "var(--sweetcraft-pink)" } : {}}
                  />
                  <span className="text-xs font-medium whitespace-nowrap">
                    {cat.name}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 z-10 flex items-center justify-center w-8 h-8 rounded-full border border-border bg-card shadow-sm hover:shadow-md transition-shadow"
              aria-label="Defiler a droite"
            >
              <ChevronRight className="w-4 h-4 text-foreground" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
