"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Wand2 } from "lucide-react"

const LABEL = "Modeler ma patisserie"

export function CustomizeFab() {
  const [expanded, setExpanded] = useState(false)
  const [isTouch, setIsTouch] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsTouch(
      typeof window !== "undefined" &&
        window.matchMedia("(hover: none)").matches,
    )
  }, [])

  // Collapse on outside tap (touch devices)
  useEffect(() => {
    if (!expanded || !isTouch) return
    const onPointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setExpanded(false)
      }
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [expanded, isTouch])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isTouch && !expanded) {
      e.preventDefault()
      setExpanded(true)
    }
  }

  return (
    <div
      ref={containerRef}
      className="fixed z-40 bottom-5 right-5 md:bottom-8 md:right-8"
      onMouseEnter={() => !isTouch && setExpanded(true)}
      onMouseLeave={() => !isTouch && setExpanded(false)}
    >
      <Link
        href="/customize"
        onClick={handleClick}
        aria-label={LABEL}
        aria-expanded={expanded}
        className="group relative flex items-center rounded-full text-white font-semibold text-sm md:text-base shadow-lg hover:shadow-xl active:scale-95 transition-all duration-300"
        style={{ background: "var(--sweetcraft-gradient)" }}
      >
        <span className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full flex-shrink-0">
          <Wand2 className="w-5 h-5 md:w-6 md:h-6" />
        </span>
        <span
          className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-out ${
            expanded
              ? "max-w-[260px] opacity-100 pr-5 md:pr-6"
              : "max-w-0 opacity-0 pr-0"
          }`}
        >
          {LABEL}
        </span>
      </Link>
    </div>
  )
}
