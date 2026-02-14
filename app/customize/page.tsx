"use client"

import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { CustomizationStudio } from "@/components/customization-studio"

export default function CustomizePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <CustomizationStudio />
      <SiteFooter />
    </div>
  )
}
