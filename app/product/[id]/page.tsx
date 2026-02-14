"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  ShoppingCart,
  Palette,
  Star,
  Heart,
} from "lucide-react"
import { getProduct, formatCFA } from "@/lib/products"
import { useCart, type CartItem } from "@/lib/cart-context"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = getProduct(parseInt(id))
  const router = useRouter()
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">Produit introuvable</h1>
            <p className="text-muted-foreground mb-6">
              {"Ce produit n'existe pas ou a ete retire."}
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

  // Simulate gallery images (same image from different angles)
  const galleryImages = [product.image, product.image, product.image]

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: `product-${product.id}-simple`,
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: 1,
    }
    addItem(cartItem)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 px-6 md:px-10 lg:px-20 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </button>
        </nav>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left: Image Gallery */}
          <div className="flex-1 max-w-2xl">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
              <Image
                src={galleryImages[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="flex gap-3">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === i
                      ? "border-primary"
                      : "border-transparent hover:border-border"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} - Vue ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex-1 max-w-lg">
            {/* Tag */}
            <span
              className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 text-white"
              style={{ background: "var(--sweetcraft-gradient)" }}
            >
              {product.tag}
            </span>

            <h1 className="text-3xl font-bold text-foreground mb-2 text-balance">
              {product.name}
            </h1>

            <p className="text-sm text-muted-foreground mb-4">{product.location}</p>

            {/* Rating placeholder */}
            <div className="flex items-center gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="w-4 h-4"
                  style={{ color: "var(--sweetcraft-orange)", fill: "var(--sweetcraft-orange)" }}
                />
              ))}
              <span className="text-sm text-muted-foreground ml-2">(24 avis)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-3xl font-bold text-foreground">
                {formatCFA(product.price)}
              </span>
              <span className="text-muted-foreground ml-2">/ piece</span>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-foreground mb-2">Description</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Details */}
            <div className="flex flex-col gap-3 mb-6 p-4 rounded-xl bg-secondary">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-foreground">Categorie :</span>
                <span className="text-sm text-muted-foreground">{product.category}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm font-medium text-foreground">Preparation :</span>
                <span className="text-sm text-muted-foreground">{product.preparationTime}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.available ? (
                  <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#4CAF50" }} />
                ) : (
                  <XCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                )}
                <span className="text-sm font-medium text-foreground">
                  {product.available ? "Disponible" : "Indisponible"}
                </span>
              </div>
            </div>

            {/* Flavors / Sizes if available */}
            {product.flavors && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-foreground mb-2">
                  Saveurs disponibles
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((f) => (
                    <span
                      key={f}
                      className="text-xs px-3 py-1.5 rounded-full border border-border bg-card text-foreground"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.sizes && (
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-foreground mb-2">
                  Tailles disponibles
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-3 py-1.5 rounded-full border border-border bg-card text-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              {product.customizable && (
                <Link
                  href={`/customize/${product.id}`}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: "var(--sweetcraft-gradient)" }}
                >
                  <Palette className="w-5 h-5" />
                  Personnaliser
                </Link>
              )}
              <button
                onClick={handleAddToCart}
                disabled={added}
                className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold border-2 transition-all ${
                  added
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-foreground bg-foreground text-card hover:opacity-90"
                }`}
              >
                {added ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Ajoute au panier
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Ajouter au panier
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
