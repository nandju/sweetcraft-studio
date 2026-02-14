"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  Banknote,
  MapPin,
  Package,
  Truck,
  CheckCircle,
} from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { formatCFA } from "@/lib/products"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"

const SHIPPING_COST = 2500

type PaymentMethod = "mobile_money" | "credit_card" | "cash_on_delivery"
type DeliveryMethod = "pickup" | "delivery"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, clearCart } = useCart()
  const total = subtotal + (items.length > 0 ? SHIPPING_COST : 0)

  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [city, setCity] = useState("")
  const [country, setCountry] = useState("")
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("delivery")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("mobile_money")
  const [notes, setNotes] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const canSubmit = fullName.trim() && phone.trim()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return

    setSubmitting(true)

    // Generate order number
    const orderNumber = `SC-${Date.now().toString(36).toUpperCase()}`

    // Store order in sessionStorage for confirmation page
    const orderData = {
      orderNumber,
      items: items.map((item) => ({
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
        customization: item.customization,
      })),
      customer: { fullName, phone, email, address, city, country },
      deliveryMethod,
      paymentMethod,
      notes,
      subtotal,
      shipping: SHIPPING_COST,
      total,
    }

    sessionStorage.setItem("sweetcraft-order", JSON.stringify(orderData))
    clearCart()

    setTimeout(() => {
      router.push("/confirmation")
    }, 800)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Panier vide
            </h1>
            <p className="text-muted-foreground mb-6">
              {"Ajoutez des articles a votre panier pour passer commande."}
            </p>
            <button
              onClick={() => router.push("/")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium transition-opacity hover:opacity-90"
              style={{ background: "var(--sweetcraft-gradient)" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Retour a la boutique
            </button>
          </div>
        </div>
        <SiteFooter />
      </div>
    )
  }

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
            Paiement
          </h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Form */}
            <div className="flex-1 flex flex-col gap-6">
              {/* Customer Info */}
              <section className="p-6 rounded-xl border border-border bg-card">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-5">
                  <MapPin className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
                  Informations client
                </h2>

                <div className="flex flex-col gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Nom complet <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jean Dupont"
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>

                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Telephone <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+225 XX XX XX XX"
                        className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Email (optionnel)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jean@exemple.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Adresse complete
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="123 Rue du Commerce, Plateau"
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>

                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Ville
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Abidjan"
                        className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Pays
                      </label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="Cote d'Ivoire"
                        className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Delivery Method */}
              <section className="p-6 rounded-xl border border-border bg-card">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-5">
                  <Truck className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
                  Mode de livraison
                </h2>

                <div className="flex flex-col gap-3">
                  {[
                    {
                      value: "delivery" as DeliveryMethod,
                      label: "Livraison a domicile",
                      desc: "Nous livrons a votre adresse",
                      icon: Truck,
                    },
                    {
                      value: "pickup" as DeliveryMethod,
                      label: "Retrait en boutique",
                      desc: "Venez recuperer votre commande",
                      icon: Package,
                    },
                  ].map(({ value, label, desc, icon: Icon }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setDeliveryMethod(value)}
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                        deliveryMethod === value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      }`}
                    >
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0 ${
                          deliveryMethod === value
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{label}</p>
                        <p className="text-xs text-muted-foreground">{desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Payment Method */}
              <section className="p-6 rounded-xl border border-border bg-card">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-5">
                  <CreditCard className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
                  Mode de paiement
                </h2>

                <div className="flex flex-col gap-3">
                  {[
                    {
                      value: "mobile_money" as PaymentMethod,
                      label: "Mobile Money",
                      desc: "Orange Money, MTN MoMo, Wave",
                      icon: Smartphone,
                    },
                    {
                      value: "credit_card" as PaymentMethod,
                      label: "Carte bancaire",
                      desc: "Visa, Mastercard",
                      icon: CreditCard,
                    },
                    {
                      value: "cash_on_delivery" as PaymentMethod,
                      label: "Paiement a la livraison",
                      desc: "Payez en especes a la reception",
                      icon: Banknote,
                    },
                  ].map(({ value, label, desc, icon: Icon }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setPaymentMethod(value)}
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                        paymentMethod === value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      }`}
                    >
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0 ${
                          paymentMethod === value
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{label}</p>
                        <p className="text-xs text-muted-foreground">{desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Notes */}
              <section className="p-6 rounded-xl border border-border bg-card">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Notes supplementaires
                </h2>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Instructions speciales pour la livraison, allergies, etc."
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </section>
            </div>

            {/* Right: Summary */}
            <div className="lg:w-96">
              <div className="sticky top-24 flex flex-col gap-4">
                <div className="p-6 rounded-xl border border-border bg-card">
                  <h2 className="text-lg font-semibold text-foreground mb-5">
                    Resume final
                  </h2>

                  {/* Items */}
                  <div className="flex flex-col gap-3 mb-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            x{item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-medium text-foreground whitespace-nowrap">
                          {formatCFA(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4 flex flex-col gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sous-total</span>
                      <span className="text-foreground">{formatCFA(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Livraison</span>
                      <span className="text-foreground">{formatCFA(SHIPPING_COST)}</span>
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
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={!canSubmit || submitting}
                  className={`flex items-center justify-center gap-2 w-full py-4 rounded-xl text-white font-bold text-base transition-all ${
                    !canSubmit || submitting
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:opacity-90"
                  }`}
                  style={{ background: "var(--sweetcraft-gradient)" }}
                >
                  {submitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Traitement en cours...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Confirmer la commande
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </main>

      <SiteFooter />
    </div>
  )
}
