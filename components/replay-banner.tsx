"use client"

import { Play, X } from "lucide-react"

interface ReplayBannerProps {
  onReplay: () => void
  onDismiss: () => void
}

export function ReplayBanner({ onReplay, onDismiss }: ReplayBannerProps) {
  return (
    <div
      className="relative flex items-center justify-center gap-3 py-2 px-4 text-sm"
      style={{
        background: "var(--sweetcraft-gradient)",
        color: "#fff",
      }}
    >
      <button
        onClick={onReplay}
        className="flex items-center gap-2 font-medium hover:underline underline-offset-2 transition-all"
      >
        <Play className="w-3.5 h-3.5 fill-current" />
        Revoir la presentation
      </button>

      <button
        onClick={onDismiss}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors"
        aria-label="Fermer la banniere"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
