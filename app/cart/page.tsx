"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, ArrowRight } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { formatCFA } from "@/lib/products"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"

const SHIPPING_COST = 2500

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart()
  const router = useRouter()

  const total = subtotal + (items.length > 0 ? SHIPPING_COST : 0)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 px-6 md:px-10 lg:px-20 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-border hover:bg-secondary transition-colors"
            aria-label="Retour"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Votre panier
          </h1>
          <span className="text-sm text-muted-foreground">
            ({items.length} article{items.length !== 1 ? "s" : ""})
          </span>
        </div>

        {items.length === 0 ? (
          /* Empty Cart */
          <div className="flex flex-col items-center justify-center py-20">
            <div
              className="flex items-center justify-center w-24 h-24 rounded-full mb-6"
              style={{ backgroundColor: "rgba(240, 98, 146, 0.1)" }}
            >
              <ShoppingBag className="w-12 h-12" style={{ color: "var(--sweetcraft-pink)" }} />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Votre panier est vide
            </h2>
            <p className="text-muted-foreground mb-8 text-center max-w-md">
              {"Decouvrez nos delicieuses patisseries et ajoutez vos favoris au panier."}
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold transition-opacity hover:opacity-90"
              style={{ background: "var(--sweetcraft-gradient)" }}
            >
              Decouvrir la boutique
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="flex-1">
              <div className="flex flex-col gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 rounded-xl border border-border bg-card"
                  >
                    {/* Image */}
                    <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <h3 className="text-sm md:text-base font-semibold text-foreground truncate">
                          {item.name}
                        </h3>
                        {/* Customization summary */}
                        {item.customization && (
                          <div className="mt-1 flex flex-col gap-0.5">
                            {item.customization.size && (
                              <p className="text-xs text-muted-foreground">
                                Taille : {item.customization.size}
                              </p>
                            )}
                            {item.customization.flavor && (
                              <p className="text-xs text-muted-foreground">
                                Saveur : {item.customization.flavor}
                              </p>
                            )}
                            {item.customization.message && (
                              <p className="text-xs text-muted-foreground">
                                Message : {item.customization.message}
                              </p>
                            )}
                            {item.customization.premiumPackaging && (
                              <p className="text-xs" style={{ color: "var(--sweetcraft-pink)" }}>
                                Emballage premium
                              </p>
                            )}
                            {item.customization.expressDelivery && (
                              <p className="text-xs" style={{ color: "var(--sweetcraft-pink)" }}>
                                Livraison express
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex items-center justify-center w-8 h-8 rounded-full border border-border hover:bg-secondary transition-colors"
                            aria-label="Diminuer la quantite"
                          >
                            <Minus className="w-3.5 h-3.5 text-foreground" />
                          </button>
                          <span className="text-sm font-medium text-foreground w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex items-center justify-center w-8 h-8 rounded-full border border-border hover:bg-secondary transition-colors"
                            aria-label="Augmenter la quantite"
                          >
                            <Plus className="w-3.5 h-3.5 text-foreground" />
                          </button>
                        </div>

                        {/* Price + Delete */}
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-foreground">
                            {formatCFA(item.price * item.quantity)}
                          </span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                            aria-label={`Supprimer ${item.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue shopping link */}
              <Link
                href="/"
                className="inline-flex items-center gap-2 mt-6 text-sm font-medium transition-colors hover:opacity-80"
                style={{ color: "var(--sweetcraft-pink)" }}
              >
                <ArrowLeft className="w-4 h-4" />
                Continuer les achats
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:w-96">
              <div className="sticky top-24 p-6 rounded-xl border border-border bg-card">
                <h2 className="text-lg font-semibold text-foreground mb-6">
                  Resume de la commande
                </h2>

                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span className="font-medium text-foreground">{formatCFA(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Livraison</span>
                    <span className="font-medium text-foreground">{formatCFA(SHIPPING_COST)}</span>
                  </div>
                  <div className="border-t border-border my-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-base font-bold text-foreground">Total</span>
                    <span
                      className="text-xl font-bold bg-clip-text text-transparent"
                      style={{ backgroundImage: "var(--sweetcraft-gradient)" }}
                    >
                      {formatCFA(total)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="flex items-center justify-center gap-2 w-full mt-6 py-3.5 rounded-xl text-white font-semibold transition-opacity hover:opacity-90"
                  style={{ background: "var(--sweetcraft-gradient)" }}
                >
                  Passer la commande
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
