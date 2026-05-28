"use client"

import { useState, useCallback, useEffect } from "react"
import { IntroVideo } from "@/components/intro-video"
import { ReplayBanner } from "@/components/replay-banner"
import { Navbar } from "@/components/navbar"
import { CategoryFilters } from "@/components/category-filters"
import { ProductGrid } from "@/components/product-grid"
import { SiteFooter } from "@/components/site-footer"
import { CustomizeFab } from "@/components/customize-fab"

export default function Home() {
  const [introState, setIntroState] = useState<"loading" | "playing" | "done">("loading")
  const [showBanner, setShowBanner] = useState(false)
  const [bannerDismissed, setBannerDismissed] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("Populaire")

  // Check sessionStorage on mount to determine if intro should play
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("sweetcraft-intro-seen")
    if (hasSeenIntro) {
      setIntroState("done")
      setShowBanner(true)
    } else {
      setIntroState("playing")
    }
  }, [])

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem("sweetcraft-intro-seen", "true")
    setIntroState("done")
    setShowBanner(true)
  }, [])

  const handleReplay = useCallback(() => {
    setShowBanner(false)
    setBannerDismissed(false)
    setIntroState("playing")
  }, [])

  const handleDismissBanner = useCallback(() => {
    setBannerDismissed(true)
  }, [])

  // Loading state while checking sessionStorage
  if (introState === "loading") {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ backgroundColor: "var(--sweetcraft-dark)" }}
      />
    )
  }

  // Show intro video overlay
  if (introState === "playing") {
    return <IntroVideo onComplete={handleIntroComplete} />
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Replay Banner */}
      {showBanner && !bannerDismissed && (
        <ReplayBanner onReplay={handleReplay} onDismiss={handleDismissBanner} />
      )}

      {/* Navbar */}
      <Navbar />

      {/* Category Filters */}
      <CategoryFilters
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* Product Grid */}
      <ProductGrid selectedCategory={selectedCategory} />

      {/* Footer */}
      <SiteFooter />

      {/* Floating Customize CTA */}
      <CustomizeFab />
    </div>
  )
}
