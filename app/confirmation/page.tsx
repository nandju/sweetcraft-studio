"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  CheckCircle,
  Package,
  Phone,
  ArrowLeft,
  Copy,
  Check,
} from "lucide-react"
import { formatCFA } from "@/lib/products"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"

interface OrderItem {
  name: string
  image: string
  price: number
  quantity: number
  customization?: Record<string, unknown>
}

interface OrderData {
  orderNumber: string
  items: OrderItem[]
  customer: {
    fullName: string
    phone: string
    email?: string
    address?: string
    city?: string
    country?: string
  }
  deliveryMethod: string
  paymentMethod: string
  notes?: string
  subtotal: number
  shipping: number
  total: number
}

export default function ConfirmationPage() {
  const [order, setOrder] = useState<OrderData | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const stored = sessionStorage.getItem("sweetcraft-order")
    if (stored) {
      setOrder(JSON.parse(stored))
    }
  }, [])

  const copyOrderNumber = () => {
    if (order) {
      navigator.clipboard.writeText(order.orderNumber)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const paymentLabels: Record<string, string> = {
    mobile_money: "Mobile Money",
    credit_card: "Carte bancaire",
    cash_on_delivery: "Paiement a la livraison",
  }

  const deliveryLabels: Record<string, string> = {
    delivery: "Livraison a domicile",
    pickup: "Retrait en boutique",
  }

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Aucune commande trouvee
            </h1>
            <p className="text-muted-foreground mb-6">
              {"Aucune commande recente n'a ete trouvee."}
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium transition-opacity hover:opacity-90"
              style={{ background: "var(--sweetcraft-gradient)" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Retour a la boutique
            </Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 px-6 md:px-10 lg:px-20 py-10">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
              style={{ background: "var(--sweetcraft-gradient)" }}
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2 text-balance">
              Merci pour votre commande !
            </h1>
            <p className="text-muted-foreground">
              Votre commande a ete recue avec succes. Nous vous contacterons par telephone pour confirmer les details.
            </p>
          </div>

          {/* Order Number */}
          <div className="flex items-center justify-center gap-3 mb-8 p-4 rounded-xl bg-secondary">
            <span className="text-sm text-muted-foreground">Numero de commande :</span>
            <span className="text-lg font-bold text-foreground">{order.orderNumber}</span>
            <button
              onClick={copyOrderNumber}
              className="p-1.5 rounded-lg hover:bg-background transition-colors"
              aria-label="Copier le numero de commande"
            >
              {copied ? (
                <Check className="w-4 h-4" style={{ color: "#4CAF50" }} />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
          </div>

          {/* Status */}
          <div
            className="flex items-center gap-3 p-4 rounded-xl mb-6"
            style={{ backgroundColor: "rgba(240, 98, 146, 0.08)" }}
          >
            <Package className="w-5 h-5 flex-shrink-0" style={{ color: "var(--sweetcraft-pink)" }} />
            <div>
              <p className="text-sm font-semibold text-foreground">Statut : En preparation</p>
              <p className="text-xs text-muted-foreground">
                Votre commande est en cours de preparation par nos patissiers.
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-3 p-4 rounded-xl mb-8"
            style={{ backgroundColor: "rgba(255, 183, 77, 0.1)" }}
          >
            <Phone className="w-5 h-5 flex-shrink-0" style={{ color: "var(--sweetcraft-orange)" }} />
            <p className="text-sm text-foreground">
              Nous vous contacterons au <span className="font-semibold">{order.customer.phone}</span> pour confirmer votre commande.
            </p>
          </div>

          {/* Order Details */}
          <div className="p-6 rounded-xl border border-border bg-card mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-5">
              Details de la commande
            </h2>

            {/* Items */}
            <div className="flex flex-col gap-4 mb-6">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">x{item.quantity}</p>
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {formatCFA(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-border pt-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sous-total</span>
                <span className="text-foreground">{formatCFA(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Livraison</span>
                <span className="text-foreground">{formatCFA(order.shipping)}</span>
              </div>
              <div className="border-t border-border my-2" />
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-foreground">Total</span>
                <span
                  className="text-xl font-bold bg-clip-text text-transparent"
                  style={{ backgroundImage: "var(--sweetcraft-gradient)" }}
                >
                  {formatCFA(order.total)}
                </span>
              </div>
            </div>
          </div>

          {/* Customer & Delivery Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="p-5 rounded-xl border border-border bg-card">
              <h3 className="text-sm font-semibold text-foreground mb-3">Client</h3>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <p>{order.customer.fullName}</p>
                <p>{order.customer.phone}</p>
                {order.customer.email && <p>{order.customer.email}</p>}
                {order.customer.address && <p>{order.customer.address}</p>}
                {order.customer.city && (
                  <p>
                    {order.customer.city}
                    {order.customer.country ? `, ${order.customer.country}` : ""}
                  </p>
                )}
              </div>
            </div>
            <div className="p-5 rounded-xl border border-border bg-card">
              <h3 className="text-sm font-semibold text-foreground mb-3">Livraison & Paiement</h3>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <p>{deliveryLabels[order.deliveryMethod] || order.deliveryMethod}</p>
                <p>{paymentLabels[order.paymentMethod] || order.paymentMethod}</p>
              </div>
            </div>
          </div>

          {/* Back to shop */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold transition-opacity hover:opacity-90"
              style={{ background: "var(--sweetcraft-gradient)" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Retour a la boutique
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
