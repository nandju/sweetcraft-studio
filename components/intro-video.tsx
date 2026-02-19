"use client"

import { useEffect, useState, useRef } from "react"

interface IntroVideoProps {
  onComplete: () => void
}

export function IntroVideo({ onComplete }: IntroVideoProps) {
  const [phase, setPhase] = useState<"playing" | "exit">("playing")
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleEnded = () => {
      setPhase("exit")
      setTimeout(() => onComplete(), 800)
    }

    video.addEventListener("ended", handleEnded)
    return () => video.removeEventListener("ended", handleEnded)
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
        phase === "exit" ? "animate-fade-out" : ""
      }`}
      style={{ backgroundColor: "var(--sweetcraft-dark)" }}
    >
      {/* Vidéo responsive avec aspect ratio */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="w-full h-full"
        style={{
          objectFit: "contain",
        }}
      >
        <source src="/videos/intro.mp4" type="video/mp4" />
        Votre navigateur ne supporte pas les vidéos HTML5.
      </video>

      {/* Overlay pour cover sur desktop */}
      <video
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full hidden lg:block"
        style={{
          objectFit: "cover",
        }}
      >
        <source src="/videos/intro.mp4" type="video/mp4" />
      </video>

      {/* Skip button */}
      <button
        onClick={() => {
          setPhase("exit")
          setTimeout(() => onComplete(), 800)
        }}
        className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20 text-xs md:text-sm font-medium px-3 md:px-4 py-2 rounded-full transition-colors"
        style={{
          color: "rgba(255, 255, 255, 0.5)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "rgba(255, 255, 255, 0.9)"
          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.5)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "rgba(255, 255, 255, 0.5)"
          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)"
        }}
      >
        Passer
      </button>
    </div>
  )
}