"use client"

import { useState, useRef, useCallback } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  ShoppingCart,
  Upload,
  X,
  CheckCircle,
  Gift,
  Truck,
  Sparkles,
  Package,
  Calendar,
  Clock,
  Type,
  Palette,
  CakeSlice,
  Star,
  Heart,
  Mic,
  ChevronRight,
} from "lucide-react"
import { products, formatCFA, type Product } from "@/lib/products"
import { useCart, type CartItem, type CartItemCustomization } from "@/lib/cart-context"

// ─────────────────────────────────────────
// Constants
// ─────────────────────────────────────────

const customizableProducts = products.filter((p) => p.customizable)

const COLORS = [
  { name: "Rose", value: "#F06292" },
  { name: "Or", value: "#FFB74D" },
  { name: "Blanc", value: "#FFFFFF" },
  { name: "Noir", value: "#1a1a1a" },
  { name: "Rouge", value: "#E57373" },
  { name: "Bleu", value: "#64B5F6" },
  { name: "Vert", value: "#81C784" },
  { name: "Violet", value: "#BA68C8" },
]

const TEXT_COLORS = [
  { name: "Blanc", value: "#FFFFFF" },
  { name: "Or", value: "#FFB74D" },
  { name: "Noir", value: "#1a1a1a" },
  { name: "Rose", value: "#F06292" },
  { name: "Argent", value: "#CFD8DC" },
]

const THEMES = [
  { id: "birthday", label: "Anniversaire", emoji: "🎂" },
  { id: "wedding", label: "Mariage", emoji: "💍" },
  { id: "corporate", label: "Entreprise", emoji: "🏢" },
  { id: "kids", label: "Enfant", emoji: "🎈" },
  { id: "minimal", label: "Minimaliste", emoji: "✨" },
]

const DECORATIONS = [
  { id: "fruits", label: "Fruits frais", price: 1500, icon: "🍓" },
  { id: "macarons", label: "Macarons", price: 2000, icon: "🍬" },
  { id: "ribbon", label: "Ruban satiné", price: 800, icon: "🎀" },
  { id: "glitter", label: "Paillettes", price: 500, icon: "✨" },
  { id: "premium_wrap", label: "Emballage premium", price: 2500, icon: "📦" },
]

const VARIANTS = ["Classique", "Premium", "Deluxe"]
const FLAVORS_ALL = ["Chocolat", "Vanille", "Fraise", "Mix"]
const SIZES_PRICES = [
  { label: "Petit", extra: 0 },
  { label: "Moyen", extra: 2000 },
  { label: "Grand", extra: 5000 },
  { label: "XL", extra: 10000 },
]

const TEXT_STYLES = ["Script", "Moderne", "Classique"]
const DELIVERY_SLOTS = ["08:00 – 10:00", "10:00 – 12:00", "12:00 – 14:00", "14:00 – 16:00", "16:00 – 18:00", "18:00 – 20:00"]

const EXTRAS = [
  { id: "express", label: "Livraison express", desc: "Recevez en 24h", price: 3000, icon: Truck },
  { id: "urgent", label: "Urgence 24h", desc: "Livraison dans les 4 heures", price: 5000, icon: Clock },
  { id: "luxury_wrap", label: "Emballage luxe", desc: "Coffret avec ruban et décoration", price: 2000, icon: Gift },
  { id: "voice", label: "Message vocal imprimé", desc: "QR code audio sur la carte", price: 1500, icon: Mic },
]

const STEPS = [
  { id: 1, label: "Produit", icon: CakeSlice },
  { id: 2, label: "Visuel", icon: Palette },
  { id: 3, label: "Texte", icon: Type },
  { id: 4, label: "Livraison", icon: Truck },
  { id: 5, label: "Résumé", icon: Star },
]

// ─────────────────────────────────────────
// Types
// ─────────────────────────────────────────

interface CustomState {
  // Step 1
  product: Product
  size: string
  sizeExtra: number
  quantity: number
  variant: string
  flavor: string
  // Step 2
  mainColor: string
  secondaryColor: string
  theme: string
  decorations: string[]
  // Step 3
  message: string
  textStyle: string
  textColor: string
  includeCard: boolean
  cardMessage: string
  logoUrl: string | null
  // Step 4
  deliveryDate: string
  deliverySlot: string
  deliveryMode: "pickup" | "delivery"
  extras: string[]
}

// ─────────────────────────────────────────
// Helper: Color Picker Row
// ─────────────────────────────────────────

function ColorRow({
  label,
  palette,
  value,
  onChange,
}: {
  label: string
  palette: { name: string; value: string }[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="mb-5 last:mb-0">
      <p className="text-sm font-medium text-foreground mb-2">{label}</p>
      <div className="flex flex-wrap gap-2.5">
        {palette.map((c) => (
          <button
            key={c.value}
            onClick={() => onChange(c.value)}
            title={c.name}
            className="relative w-9 h-9 rounded-full border-2 transition-all"
            style={{
              backgroundColor: c.value,
              borderColor: value === c.value ? "var(--sweetcraft-pink)" : "var(--border)",
              transform: value === c.value ? "scale(1.15)" : "scale(1)",
              boxShadow: value === c.value ? "0 0 0 2px white, 0 0 0 4px var(--sweetcraft-pink)" : "none",
            }}
          >
            {value === c.value && (
              <CheckCircle
                className="absolute inset-0 m-auto w-4 h-4"
                style={{ color: c.value === "#FFFFFF" || c.value === "#FFB74D" || c.value === "#CFD8DC" ? "#333" : "#fff" }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────
// Component: Live Preview
// ─────────────────────────────────────────

function LivePreview({ state }: { state: CustomState }) {
  const totalPrice = calcTotal(state)
  const sizeScale = state.size === "XL" ? 1 : state.size === "Grand" ? 0.92 : state.size === "Moyen" ? 0.82 : 0.72
  const themeEmoji = THEMES.find((t) => t.id === state.theme)?.emoji || "✨"

  return (
    <div className="sticky top-24 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-foreground">Aperçu en direct</h2>
        <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-secondary">
          {themeEmoji} {THEMES.find((t) => t.id === state.theme)?.label || ""}
        </span>
      </div>

      {/* Preview Card */}
      <div
        className="relative rounded-2xl overflow-hidden border-2 transition-all duration-300"
        style={{ borderColor: state.mainColor }}
      >
        {/* Product image */}
        <div
          className="relative overflow-hidden transition-all duration-500"
          style={{ aspectRatio: "1/1", transform: `scale(${sizeScale})`, transformOrigin: "center" }}
        >
          <Image
            src={state.product.image}
            alt={state.product.name}
            fill
            className="object-cover"
            sizes="40vw"
          />
          {/* Color tint overlay */}
          <div
            className="absolute inset-0 mix-blend-multiply opacity-20 transition-colors duration-300"
            style={{ backgroundColor: state.mainColor }}
          />
          {/* Secondary stripe bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-2 transition-colors duration-300"
            style={{ backgroundColor: state.secondaryColor }}
          />
          {/* Decorative ribbon if selected */}
          {state.decorations.includes("ribbon") && (
            <div
              className="absolute top-0 right-8 w-8 h-20 rounded-b-md shadow-md transition-colors duration-300"
              style={{ backgroundColor: state.secondaryColor }}
            />
          )}
          {/* Logo upload overlay */}
          {state.logoUrl && (
            <div className="absolute top-3 left-3 w-16 h-16 rounded-lg overflow-hidden border-2 border-white shadow-lg bg-white">
              <Image src={state.logoUrl} alt="Logo" fill className="object-contain" />
            </div>
          )}
          {/* Message overlay */}
          {state.message && (
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
              <p
                className="text-center drop-shadow-md transition-all duration-200"
                style={{
                  color: state.textColor,
                  fontFamily: state.textStyle === "Script" ? "cursive" : state.textStyle === "Moderne" ? "monospace" : "inherit",
                  fontSize: "clamp(0.85rem, 2vw, 1.1rem)",
                }}
              >
                {state.message}
              </p>
            </div>
          )}
          {/* Glitter indicator */}
          {state.decorations.includes("glitter") && (
            <div className="absolute top-3 right-3 flex gap-1">
              <Sparkles className="w-5 h-5 text-yellow-300 drop-shadow" />
            </div>
          )}
        </div>
        {/* Premium packaging strip */}
        {(state.extras.includes("luxury_wrap") || state.decorations.includes("premium_wrap")) && (
          <div
            className="py-2 text-center text-xs font-bold text-white tracking-widest uppercase"
            style={{ background: "var(--sweetcraft-gradient)" }}
          >
            ✨ Emballage Luxe ✨
          </div>
        )}
      </div>

      {/* Color swatches */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Palette :</span>
        {[state.mainColor, state.secondaryColor].map((c, i) => (
          <div key={i} className="w-6 h-6 rounded-full border border-border shadow-sm" style={{ backgroundColor: c }} />
        ))}
      </div>

      {/* Quick tags */}
      <div className="flex flex-wrap gap-1.5">
        {state.size && (
          <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">{state.size}</span>
        )}
        {state.flavor && (
          <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">{state.flavor}</span>
        )}
        {state.variant && (
          <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">{state.variant}</span>
        )}
        {state.quantity > 1 && (
          <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">×{state.quantity}</span>
        )}
        {state.decorations.map((d) => {
          const dec = DECORATIONS.find((x) => x.id === d)
          return (
            <span key={d} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">
              {dec?.icon} {dec?.label}
            </span>
          )
        })}
      </div>

      {/* Live price */}
      <div
        className="rounded-xl p-4 border"
        style={{ borderColor: "var(--sweetcraft-pink)", background: "rgba(240,98,146,0.05)" }}
      >
        <p className="text-xs text-muted-foreground mb-1">Total estimé</p>
        <p
          className="text-2xl font-bold bg-clip-text text-transparent"
          style={{ backgroundImage: "var(--sweetcraft-gradient)" }}
        >
          {formatCFA(totalPrice)}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">pour {state.quantity} unité{state.quantity > 1 ? "s" : ""}</p>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────
// Price Calculation
// ─────────────────────────────────────────

function calcTotal(state: CustomState): number {
  const sizeExtra = SIZES_PRICES.find((s) => s.label === state.size)?.extra ?? 0
  const decorExtra = state.decorations.reduce((acc, id) => {
    return acc + (DECORATIONS.find((d) => d.id === id)?.price ?? 0)
  }, 0)
  const extrasExtra = state.extras.reduce((acc, id) => {
    return acc + (EXTRAS.find((e) => e.id === id)?.price ?? 0)
  }, 0)
  const deliveryExtra = state.deliveryMode === "delivery" ? 2000 : 0
  const unit = state.product.price + sizeExtra + decorExtra + extrasExtra + deliveryExtra
  return unit * state.quantity
}

// ─────────────────────────────────────────
// Step Components
// ─────────────────────────────────────────

function Step1({ state, update }: { state: CustomState; update: (k: keyof CustomState, v: any) => void }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Product selection */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <CakeSlice className="w-4 h-4" style={{ color: "var(--sweetcraft-pink)" }} />
          Produit
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {customizableProducts.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                update("product", p)
                update("size", p.sizes?.[0] || "Moyen")
                update("flavor", p.flavors?.[0] || "Chocolat")
              }}
              className="relative flex flex-col rounded-xl border-2 overflow-hidden transition-all text-left"
              style={{
                borderColor: state.product.id === p.id ? "var(--sweetcraft-pink)" : "var(--border)",
                background: state.product.id === p.id ? "rgba(240,98,146,0.06)" : "var(--card)",
              }}
            >
              <div className="relative w-full aspect-[4/3]">
                <Image src={p.image} alt={p.name} fill className="object-cover" sizes="200px" />
              </div>
              <div className="p-2.5">
                <p className="text-xs font-semibold text-foreground truncate">{p.name}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--sweetcraft-pink)" }}>
                  {formatCFA(p.price)}
                </p>
              </div>
              {state.product.id === p.id && (
                <div
                  className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "var(--sweetcraft-gradient)" }}
                >
                  <CheckCircle className="w-3.5 h-3.5 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Taille</h3>
        <div className="grid grid-cols-4 gap-2">
          {SIZES_PRICES.map((s) => (
            <button
              key={s.label}
              onClick={() => update("size", s.label)}
              className="flex flex-col items-center py-3 rounded-xl border-2 text-sm font-medium transition-all"
              style={{
                borderColor: state.size === s.label ? "var(--sweetcraft-pink)" : "var(--border)",
                background: state.size === s.label ? "rgba(240,98,146,0.06)" : "var(--card)",
                color: "var(--foreground)",
              }}
            >
              <span>{s.label}</span>
              {s.extra > 0 && (
                <span className="text-[10px] mt-0.5 opacity-60">+{formatCFA(s.extra)}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Quantité</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={() => update("quantity", Math.max(1, state.quantity - 1))}
            className="w-10 h-10 rounded-lg border border-border bg-card text-foreground flex items-center justify-center hover:bg-secondary transition-colors text-xl font-medium"
          >
            −
          </button>
          <span className="text-xl font-bold text-foreground w-10 text-center">{state.quantity}</span>
          <button
            onClick={() => update("quantity", state.quantity + 1)}
            className="w-10 h-10 rounded-lg border border-border bg-card text-foreground flex items-center justify-center hover:bg-secondary transition-colors text-xl font-medium"
          >
            +
          </button>
        </div>
      </div>

      {/* Variant */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Gamme</h3>
        <div className="flex gap-2 flex-wrap">
          {VARIANTS.map((v) => (
            <button
              key={v}
              onClick={() => update("variant", v)}
              className="px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all"
              style={{
                borderColor: state.variant === v ? "var(--sweetcraft-pink)" : "var(--border)",
                background: state.variant === v ? "rgba(240,98,146,0.06)" : "var(--card)",
                color: "var(--foreground)",
              }}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Flavor */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Saveur</h3>
        <div className="flex gap-2 flex-wrap">
          {FLAVORS_ALL.map((f) => (
            <button
              key={f}
              onClick={() => update("flavor", f)}
              className="px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all"
              style={{
                borderColor: state.flavor === f ? "var(--sweetcraft-pink)" : "var(--border)",
                background: state.flavor === f ? "rgba(240,98,146,0.06)" : "var(--card)",
                color: "var(--foreground)",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Base price recap */}
      <div className="mt-2 p-4 rounded-xl bg-secondary/60 text-sm text-muted-foreground">
        Prix de base recalculé :{" "}
        <span className="font-bold text-foreground">
          {formatCFA(
            (state.product.price + (SIZES_PRICES.find((s) => s.label === state.size)?.extra ?? 0)) * state.quantity
          )}
        </span>
      </div>
    </div>
  )
}

function Step2({ state, update }: { state: CustomState; update: (k: keyof CustomState, v: any) => void }) {
  const toggleDecoration = (id: string) => {
    const current = state.decorations
    update("decorations", current.includes(id) ? current.filter((d) => d !== id) : [...current, id])
  }
  return (
    <div className="flex flex-col gap-6">
      {/* Colors */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Palette className="w-4 h-4" style={{ color: "var(--sweetcraft-pink)" }} />
          Couleurs
        </h3>
        <ColorRow label="Couleur principale" palette={COLORS} value={state.mainColor} onChange={(v) => update("mainColor", v)} />
        <ColorRow label="Couleur secondaire" palette={COLORS} value={state.secondaryColor} onChange={(v) => update("secondaryColor", v)} />
      </div>

      {/* Theme */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Thème</h3>
        <div className="grid grid-cols-5 gap-2">
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => update("theme", t.id)}
              className="flex flex-col items-center gap-1 py-3 rounded-xl border-2 text-xs font-medium transition-all"
              style={{
                borderColor: state.theme === t.id ? "var(--sweetcraft-pink)" : "var(--border)",
                background: state.theme === t.id ? "rgba(240,98,146,0.06)" : "var(--card)",
                color: "var(--foreground)",
              }}
            >
              <span className="text-xl">{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Decorations */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Décorations</h3>
        <div className="flex flex-col gap-2">
          {DECORATIONS.map((d) => {
            const active = state.decorations.includes(d.id)
            return (
              <button
                key={d.id}
                onClick={() => toggleDecoration(d.id)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all"
                style={{
                  borderColor: active ? "var(--sweetcraft-pink)" : "var(--border)",
                  background: active ? "rgba(240,98,146,0.06)" : "var(--card)",
                }}
              >
                <span className="text-xl flex-shrink-0">{d.icon}</span>
                <span className="flex-1 text-sm font-medium text-foreground">{d.label}</span>
                {d.price > 0 && (
                  <span className="text-xs font-semibold" style={{ color: "var(--sweetcraft-pink)" }}>
                    +{formatCFA(d.price)}
                  </span>
                )}
                <div
                  className="w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all"
                  style={{
                    borderColor: active ? "var(--sweetcraft-pink)" : "var(--border)",
                    background: active ? "var(--sweetcraft-gradient)" : "transparent",
                  }}
                >
                  {active && <CheckCircle className="w-3 h-3 text-white" />}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Step3({ state, update, fileInputRef }: { state: CustomState; update: (k: keyof CustomState, v: any) => void; fileInputRef: React.RefObject<HTMLInputElement> }) {
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => update("logoUrl", reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Message principal */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Type className="w-4 h-4" style={{ color: "var(--sweetcraft-pink)" }} />
          Message principal
        </h3>
        <input
          type="text"
          value={state.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Ex: Joyeux Anniversaire Marie ! 🎂"
          maxLength={50}
          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <p className="text-xs text-muted-foreground mt-1">{state.message.length}/50 caractères</p>
      </div>

      {/* Style texte */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Style du texte</h3>
        <div className="flex gap-2 flex-wrap">
          {TEXT_STYLES.map((s) => (
            <button
              key={s}
              onClick={() => update("textStyle", s)}
              className="px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all"
              style={{
                borderColor: state.textStyle === s ? "var(--sweetcraft-pink)" : "var(--border)",
                background: state.textStyle === s ? "rgba(240,98,146,0.06)" : "var(--card)",
                color: "var(--foreground)",
                fontFamily: s === "Script" ? "cursive" : s === "Moderne" ? "monospace" : "inherit",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Couleur du texte */}
      <div>
        <ColorRow label="Couleur du texte" palette={TEXT_COLORS} value={state.textColor} onChange={(v) => update("textColor", v)} />
      </div>

      {/* Carte incluse */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-foreground">Carte incluse</h3>
          <button
            onClick={() => update("includeCard", !state.includeCard)}
            className="relative w-12 h-6 rounded-full transition-all"
            style={{ background: state.includeCard ? "var(--sweetcraft-gradient)" : "var(--secondary)" }}
          >
            <div
              className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
              style={{ left: state.includeCard ? "calc(100% - 1.375rem)" : "0.125rem" }}
            />
          </button>
        </div>
        {state.includeCard && (
          <textarea
            value={state.cardMessage}
            onChange={(e) => update("cardMessage", e.target.value)}
            placeholder="Rédigez votre message pour la carte..."
            maxLength={200}
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        )}
      </div>

      {/* Logo / Image */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Upload className="w-4 h-4" style={{ color: "var(--sweetcraft-pink)" }} />
          Image / Logo (optionnel)
        </h3>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
        {state.logoUrl ? (
          <div className="flex items-center gap-4">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-border bg-white">
              <Image src={state.logoUrl} alt="Logo" fill className="object-contain" />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-foreground">Image ajoutée ✓</p>
              <button
                onClick={() => {
                  update("logoUrl", null)
                  if (fileInputRef.current) fileInputRef.current.value = ""
                }}
                className="flex items-center gap-1 text-sm text-destructive hover:underline"
              >
                <X className="w-4 h-4" /> Supprimer
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-8 border-2 border-dashed rounded-xl flex flex-col items-center gap-2 text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
            style={{ borderColor: "var(--border)" }}
          >
            <Upload className="w-7 h-7" />
            <span className="text-sm font-medium">Cliquez pour ajouter un logo ou une photo</span>
            <span className="text-xs">PNG, JPG, SVG – Max 5 Mo</span>
          </button>
        )}
      </div>
    </div>
  )
}

function Step4({ state, update }: { state: CustomState; update: (k: keyof CustomState, v: any) => void }) {
  const toggleExtra = (id: string) => {
    const current = state.extras
    update("extras", current.includes(id) ? current.filter((e) => e !== id) : [...current, id])
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Date */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4" style={{ color: "var(--sweetcraft-pink)" }} />
          Date de livraison / retrait
        </h3>
        <input
          type="date"
          value={state.deliveryDate}
          onChange={(e) => update("deliveryDate", e.target.value)}
          min={new Date().toISOString().split("T")[0]}
          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Horaire */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Clock className="w-4 h-4" style={{ color: "var(--sweetcraft-pink)" }} />
          Créneau horaire
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {DELIVERY_SLOTS.map((slot) => (
            <button
              key={slot}
              onClick={() => update("deliverySlot", slot)}
              className="py-2.5 rounded-xl border-2 text-xs font-medium transition-all"
              style={{
                borderColor: state.deliverySlot === slot ? "var(--sweetcraft-pink)" : "var(--border)",
                background: state.deliverySlot === slot ? "rgba(240,98,146,0.06)" : "var(--card)",
                color: "var(--foreground)",
              }}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      {/* Mode */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Mode de réception</h3>
        <div className="grid grid-cols-2 gap-3">
          {(["pickup", "delivery"] as const).map((mode) => {
            const label = mode === "pickup" ? "Retrait en boutique" : "Livraison à domicile"
            const icon = mode === "pickup" ? Package : Truck
            const IconComp = icon
            const extra = mode === "delivery" ? "+2 000 FCFA" : "Gratuit"
            return (
              <button
                key={mode}
                onClick={() => update("deliveryMode", mode)}
                className="flex flex-col items-center gap-2 py-4 rounded-xl border-2 text-sm font-medium transition-all"
                style={{
                  borderColor: state.deliveryMode === mode ? "var(--sweetcraft-pink)" : "var(--border)",
                  background: state.deliveryMode === mode ? "rgba(240,98,146,0.06)" : "var(--card)",
                  color: "var(--foreground)",
                }}
              >
                <IconComp className="w-6 h-6" style={{ color: state.deliveryMode === mode ? "var(--sweetcraft-pink)" : "var(--muted-foreground)" }} />
                <span>{label}</span>
                <span className="text-xs opacity-60">{extra}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Extras */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4" style={{ color: "var(--sweetcraft-pink)" }} />
          Options supplémentaires
        </h3>
        <div className="flex flex-col gap-2">
          {EXTRAS.map(({ id, label, desc, price, icon: Icon }) => {
            const active = state.extras.includes(id)
            return (
              <button
                key={id}
                onClick={() => toggleExtra(id)}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-left transition-all"
                style={{
                  borderColor: active ? "var(--sweetcraft-pink)" : "var(--border)",
                  background: active ? "rgba(240,98,146,0.06)" : "var(--card)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                  style={{ background: active ? "var(--sweetcraft-gradient)" : "var(--secondary)" }}
                >
                  <Icon className="w-5 h-5" style={{ color: active ? "white" : "var(--muted-foreground)" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
                <span className="text-xs font-bold flex-shrink-0" style={{ color: "var(--sweetcraft-pink)" }}>
                  +{formatCFA(price)}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Step5({ state }: { state: CustomState }) {
  const sizeExtra = SIZES_PRICES.find((s) => s.label === state.size)?.extra ?? 0
  const decorExtra = state.decorations.reduce((acc, id) => acc + (DECORATIONS.find((d) => d.id === id)?.price ?? 0), 0)
  const extrasExtra = state.extras.reduce((acc, id) => acc + (EXTRAS.find((e) => e.id === id)?.price ?? 0), 0)
  const deliveryExtra = state.deliveryMode === "delivery" ? 2000 : 0
  const unitPrice = state.product.price + sizeExtra + decorExtra + extrasExtra + deliveryExtra
  const total = unitPrice * state.quantity

  const rows = [
    { label: "Prix de base", value: formatCFA(state.product.price) },
    ...(sizeExtra > 0 ? [{ label: `Supplément taille (${state.size})`, value: `+${formatCFA(sizeExtra)}` }] : []),
    ...(decorExtra > 0 ? [{ label: "Décorations", value: `+${formatCFA(decorExtra)}` }] : []),
    ...(extrasExtra > 0 ? [{ label: "Options supplémentaires", value: `+${formatCFA(extrasExtra)}` }] : []),
    ...(deliveryExtra > 0 ? [{ label: "Livraison", value: `+${formatCFA(deliveryExtra)}` }] : []),
    { label: `× ${state.quantity} unité${state.quantity > 1 ? "s" : ""}`, value: `= ${formatCFA(total)}` },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Récapitulatif produit */}
      <div className="p-4 rounded-xl border border-border bg-card">
        <h3 className="text-sm font-semibold text-foreground mb-3">Récapitulatif</h3>
        <div className="flex gap-4">
          <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
            <Image src={state.product.image} alt={state.product.name} fill className="object-cover" sizes="80px" />
          </div>
          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">{state.product.name}</p>
            <p>Taille : {state.size} — {state.variant} — {state.flavor}</p>
            <p>Thème : {THEMES.find((t) => t.id === state.theme)?.label}</p>
            {state.message && <p>Message : « {state.message} »</p>}
            {state.decorations.length > 0 && (
              <p>Décorations : {state.decorations.map((d) => DECORATIONS.find((x) => x.id === d)?.label).join(", ")}</p>
            )}
            {state.extras.length > 0 && (
              <p>Options : {state.extras.map((e) => EXTRAS.find((x) => x.id === e)?.label).join(", ")}</p>
            )}
            {state.deliveryDate && <p>Livraison : {state.deliveryDate} {state.deliverySlot && `· ${state.deliverySlot}`}</p>}
            <p>Réception : {state.deliveryMode === "pickup" ? "Retrait en boutique" : "Livraison à domicile"}</p>
          </div>
        </div>
      </div>

      {/* Calcul détaillé */}
      <div className="p-4 rounded-xl border border-border bg-card">
        <h3 className="text-sm font-semibold text-foreground mb-3">Détail du prix</h3>
        <div className="flex flex-col gap-2">
          {rows.map((row, i) => (
            <div key={i} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{row.label}</span>
              <span className={`font-medium ${i === rows.length - 1 ? "text-foreground font-bold text-base" : "text-foreground"}`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <span className="text-base font-bold text-foreground">Total final</span>
          <span
            className="text-2xl font-bold bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--sweetcraft-gradient)" }}
          >
            {formatCFA(total)}
          </span>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────

export function CustomizationStudio() {
  const router = useRouter()
  const { addItem } = useCart()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [added, setAdded] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)

  const initialProduct = customizableProducts[0]

  const [state, setState] = useState<CustomState>({
    product: initialProduct,
    size: SIZES_PRICES[1].label,
    sizeExtra: SIZES_PRICES[1].extra,
    quantity: 1,
    variant: "Classique",
    flavor: "Chocolat",
    mainColor: COLORS[0].value,
    secondaryColor: COLORS[2].value,
    theme: "birthday",
    decorations: [],
    message: "",
    textStyle: "Classique",
    textColor: "#FFFFFF",
    includeCard: false,
    cardMessage: "",
    logoUrl: null,
    deliveryDate: "",
    deliverySlot: "",
    deliveryMode: "pickup",
    extras: [],
  })

  const update = useCallback(<K extends keyof CustomState>(key: K, value: CustomState[K]) => {
    setState((prev) => ({ ...prev, [key]: value }))
  }, [])

  // Step validation
  const canProceed = () => {
    if (currentStep === 1) return state.product && state.size && state.quantity >= 1
    if (currentStep === 4) return state.deliveryDate !== ""
    return true
  }

  const goNext = () => {
    if (currentStep < 5 && canProceed()) {
      setCurrentStep((s) => s + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }
  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleAddToCart = () => {
    const customization: CartItemCustomization = {
      size: state.size,
      flavor: state.flavor,
      mainColor: state.mainColor,
      secondaryColor: state.secondaryColor,
      message: state.message || undefined,
      cardMessage: state.cardMessage || undefined,
      font: state.textStyle,
      logoUrl: state.logoUrl || undefined,
      expressDelivery: state.extras.includes("express"),
      premiumPackaging: state.extras.includes("luxury_wrap"),
      urgentDelivery: state.extras.includes("urgent"),
      extraDecoration: state.decorations.length > 0,
      deliveryDate: state.deliveryDate || undefined,
      deliveryTime: state.deliverySlot || undefined,
    }
    const cartItem: CartItem = {
      id: `custom-${state.product.id}-${Date.now()}`,
      productId: state.product.id,
      name: state.product.name,
      image: state.product.image,
      price: calcTotal(state) / state.quantity,
      quantity: state.quantity,
      customization,
    }
    addItem(cartItem)
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      router.push("/cart")
    }, 1200)
  }

  const totalPrice = calcTotal(state)

  return (
    <main className="flex-1 px-4 md:px-10 lg:px-20 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center justify-center w-10 h-10 rounded-full border border-border hover:bg-secondary transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Atelier de Personnalisation</h1>
          <p className="text-sm text-muted-foreground mt-1">Créez votre création unique sur-mesure</p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="mb-8">
        {/* Progress bar */}
        <div className="relative h-1.5 bg-secondary rounded-full mb-5 overflow-hidden">
          <div
            className="absolute left-0 top-0 h-full rounded-full transition-all duration-500"
            style={{
              width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%`,
              background: "var(--sweetcraft-gradient)",
            }}
          />
        </div>
        {/* Step pills */}
        <div className="flex items-center justify-between">
          {STEPS.map((step) => {
            const Icon = step.icon
            const done = currentStep > step.id
            const active = currentStep === step.id
            return (
              <div key={step.id} className="flex flex-col items-center gap-1.5">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all"
                  style={{
                    borderColor: done || active ? "var(--sweetcraft-pink)" : "var(--border)",
                    background: done ? "var(--sweetcraft-gradient)" : active ? "rgba(240,98,146,0.12)" : "var(--card)",
                  }}
                >
                  {done ? (
                    <CheckCircle className="w-4 h-4 text-white" />
                  ) : (
                    <Icon className="w-4 h-4" style={{ color: active ? "var(--sweetcraft-pink)" : "var(--muted-foreground)" }} />
                  )}
                </div>
                <span
                  className="text-[10px] font-medium hidden sm:block"
                  style={{ color: active ? "var(--sweetcraft-pink)" : "var(--muted-foreground)" }}
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Two-column layout */}
      <div className="flex flex-col lg:flex-row gap-8 mb-28">
        {/* LEFT: Live Preview (40%) */}
        <div className="lg:w-[40%]">
          <LivePreview state={state} />
        </div>

        {/* RIGHT: Step form (60%) */}
        <div className="lg:w-[60%]">
          <div className="p-5 md:p-6 rounded-2xl border border-border bg-card">
            <h2 className="text-base font-bold text-foreground mb-6 flex items-center gap-2">
              {(() => {
                const s = STEPS[currentStep - 1]
                const Icon = s.icon
                return (
                  <>
                    <Icon className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
                    Étape {currentStep} — {s.label}
                  </>
                )
              })()}
            </h2>

            {currentStep === 1 && <Step1 state={state} update={update} />}
            {currentStep === 2 && <Step2 state={state} update={update} />}
            {currentStep === 3 && <Step3 state={state} update={update} fileInputRef={fileInputRef} />}
            {currentStep === 4 && <Step4 state={state} update={update} />}
            {currentStep === 5 && <Step5 state={state} />}
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-4">
            <button
              onClick={goBack}
              disabled={currentStep === 1}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </button>

            {currentStep < 5 ? (
              <button
                onClick={goNext}
                disabled={!canProceed()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 hover:shadow-lg"
                style={{ background: "var(--sweetcraft-gradient)" }}
              >
                Suivant
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleAddToCart}
                disabled={added}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 hover:shadow-lg"
                style={!added ? { background: "var(--sweetcraft-gradient)" } : { background: "#22c55e" }}
              >
                {added ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Ajouté !
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Ajouter au panier — {formatCFA(totalPrice)}
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 px-4 md:px-10 lg:px-20 py-3 bg-card border-t border-border shadow-[0_-4px_24px_rgba(0,0,0,0.09)] z-40">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm">
              <span className="font-semibold text-foreground">{state.product.name}</span>
              <span className="text-muted-foreground">{state.size} · {state.flavor} · ×{state.quantity}</span>
              {state.message && (
                <span className="text-muted-foreground truncate max-w-[160px] italic">"{state.message}"</span>
              )}
            </div>
            <span
              className="text-lg font-bold bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--sweetcraft-gradient)" }}
            >
              {formatCFA(totalPrice)}
            </span>
          </div>

          {/* Mini step navigator in sticky bar */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {STEPS.map((s) => (
              <div
                key={s.id}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  background: currentStep >= s.id ? "var(--sweetcraft-gradient)" : "var(--border)",
                  transform: currentStep === s.id ? "scale(1.4)" : "scale(1)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}