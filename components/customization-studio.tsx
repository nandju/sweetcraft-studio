"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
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
  Shapes,
  CakeSlice,
} from "lucide-react"
import { products, formatCFA, type Product } from "@/lib/products"
import { useCart, type CartItem, type CartItemCustomization } from "@/lib/cart-context"

// Only customizable products + all products as options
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

const FONTS = [
  { name: "Classique", family: "inherit" },
  { name: "Cursive", family: "cursive" },
  { name: "Moderne", family: "monospace" },
  { name: "Manuscrit", family: "fantasy" },
]

const SHAPES = ["Rond", "Carre", "Rectangulaire", "Coeur", "Etoile"]
const BOX_TYPES = ["Standard", "Coffret luxe", "Boite a fenetre", "Panier garni"]

export function CustomizationStudio() {
  const router = useRouter()
  const { addItem } = useCart()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [added, setAdded] = useState(false)

  // Product selection
  const [selectedProduct, setSelectedProduct] = useState<Product>(customizableProducts[0])

  // Customization state
  const [selectedSize, setSelectedSize] = useState(customizableProducts[0]?.sizes?.[0] || "")
  const [selectedFlavor, setSelectedFlavor] = useState(customizableProducts[0]?.flavors?.[0] || "")
  const [quantity, setQuantity] = useState(1)
  const [selectedShape, setSelectedShape] = useState(SHAPES[0])
  const [selectedBox, setSelectedBox] = useState(BOX_TYPES[0])
  const [mainColor, setMainColor] = useState(COLORS[0].value)
  const [secondaryColor, setSecondaryColor] = useState(COLORS[2].value)
  const [ribbonColor, setRibbonColor] = useState(COLORS[1].value)
  const [message, setMessage] = useState("")
  const [cardMessage, setCardMessage] = useState("")
  const [selectedFont, setSelectedFont] = useState(FONTS[0])
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [expressDelivery, setExpressDelivery] = useState(false)
  const [premiumPackaging, setPremiumPackaging] = useState(false)
  const [urgentDelivery, setUrgentDelivery] = useState(false)
  const [extraDecoration, setExtraDecoration] = useState(false)
  const [deliveryDate, setDeliveryDate] = useState("")
  const [deliveryTime, setDeliveryTime] = useState("")

  const handleProductChange = (product: Product) => {
    setSelectedProduct(product)
    setSelectedSize(product.sizes?.[0] || "")
    setSelectedFlavor(product.flavors?.[0] || "")
    setQuantity(1)
  }

  // Price calculation
  const extrasPrice =
    (expressDelivery ? 3000 : 0) +
    (premiumPackaging ? 2000 : 0) +
    (urgentDelivery ? 5000 : 0) +
    (extraDecoration ? 2500 : 0) +
    (selectedBox === "Coffret luxe" ? 3000 : selectedBox === "Panier garni" ? 2500 : selectedBox === "Boite a fenetre" ? 1500 : 0)

  const sizeMultiplier = selectedProduct.sizes
    ? 1 + selectedProduct.sizes.indexOf(selectedSize) * 0.5
    : 1

  const unitPrice = Math.round(selectedProduct.price * sizeMultiplier + extrasPrice)
  const totalPrice = unitPrice * quantity

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setLogoPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handleAddToCart = () => {
    const customization: CartItemCustomization = {
      size: selectedSize,
      flavor: selectedFlavor,
      mainColor,
      secondaryColor,
      ribbonColor,
      message: message || undefined,
      cardMessage: cardMessage || undefined,
      font: selectedFont.name,
      logoUrl: logoPreview || undefined,
      expressDelivery,
      premiumPackaging,
      urgentDelivery,
      extraDecoration,
      deliveryDate: deliveryDate || undefined,
      deliveryTime: deliveryTime || undefined,
    }

    const cartItem: CartItem = {
      id: `custom-${selectedProduct.id}-${Date.now()}`,
      productId: selectedProduct.id,
      name: selectedProduct.name,
      image: selectedProduct.image,
      price: unitPrice,
      quantity,
      customization,
    }

    addItem(cartItem)
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      router.push("/cart")
    }, 1200)
  }

  return (
    <main className="flex-1 px-4 md:px-10 lg:px-20 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center justify-center w-10 h-10 rounded-full border border-border hover:bg-secondary transition-colors"
          aria-label="Retour"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Atelier de Personnalisation
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Creez votre creation unique et sur-mesure
          </p>
        </div>
      </div>

      {/* =============================== */}
      {/* AREA 1: Product Selection */}
      {/* =============================== */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
          <CakeSlice className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
          Choisissez votre produit
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {customizableProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => handleProductChange(product)}
              className={`relative flex flex-col items-center rounded-xl border-2 p-3 transition-all ${
                selectedProduct.id === product.id
                  ? "border-primary shadow-md bg-primary/5"
                  : "border-border hover:border-primary/40 bg-card"
              }`}
            >
              <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-2">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                />
              </div>
              <p className="text-xs font-semibold text-foreground text-center leading-tight truncate w-full">
                {product.name}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--sweetcraft-pink)" }}>
                {formatCFA(product.price)}
              </p>
              {selectedProduct.id === product.id && (
                <div
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "var(--sweetcraft-gradient)" }}
                >
                  <CheckCircle className="w-3.5 h-3.5 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* =============================== */}
      {/* AREA 2: Two-Column Layout */}
      {/* =============================== */}
      <div className="flex flex-col lg:flex-row gap-8 mb-8">
        {/* LEFT: Live Preview */}
        <div className="lg:w-5/12">
          <div className="sticky top-24">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
              Apercu en direct
            </h2>
            <div
              className="relative rounded-2xl overflow-hidden border-2 transition-colors"
              style={{ borderColor: mainColor }}
            >
              {/* Product image */}
              <div className="relative aspect-square">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover transition-all duration-300"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                {/* Color tint */}
                <div
                  className="absolute inset-0 mix-blend-multiply opacity-15 transition-colors duration-300"
                  style={{ backgroundColor: mainColor }}
                />
                {/* Ribbon */}
                <div
                  className="absolute top-0 right-8 w-10 h-24 rounded-b-sm shadow-lg transition-colors duration-300"
                  style={{ backgroundColor: ribbonColor }}
                />
                {/* Secondary accent corner */}
                <div
                  className="absolute bottom-0 left-0 w-full h-1.5 transition-colors duration-300"
                  style={{ backgroundColor: secondaryColor }}
                />
                {/* Shape indicator */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold text-white/90 bg-black/40 backdrop-blur-sm">
                  {selectedShape}
                </div>
                {/* Message overlay */}
                {message && (
                  <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                    <p
                      className="text-white text-lg text-center drop-shadow-md"
                      style={{ fontFamily: selectedFont.family }}
                    >
                      {message}
                    </p>
                  </div>
                )}
                {/* Logo overlay */}
                {logoPreview && (
                  <div className="absolute top-3 left-3 mt-7 w-16 h-16 rounded-lg overflow-hidden border-2 border-white shadow-lg">
                    <Image
                      src={logoPreview}
                      alt="Logo personnalise"
                      fill
                      className="object-contain bg-white"
                    />
                  </div>
                )}
                {/* Decorations indicator */}
                {extraDecoration && (
                  <div className="absolute top-3 right-3 mt-24">
                    <Sparkles className="w-6 h-6 text-yellow-300 drop-shadow-lg" />
                  </div>
                )}
              </div>
              {/* Packaging strip */}
              {premiumPackaging && (
                <div
                  className="py-2.5 text-center text-xs font-bold text-white tracking-widest uppercase"
                  style={{ background: "var(--sweetcraft-gradient)" }}
                >
                  Emballage Premium
                </div>
              )}
            </div>

            {/* Color swatches preview */}
            <div className="flex items-center gap-3 mt-4">
              <span className="text-xs text-muted-foreground">Couleurs :</span>
              <div className="flex gap-2">
                {[
                  { color: mainColor, label: "Principale" },
                  { color: secondaryColor, label: "Secondaire" },
                  { color: ribbonColor, label: "Ruban" },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="w-7 h-7 rounded-full border border-border shadow-sm"
                    style={{ backgroundColor: c.color }}
                    title={c.label}
                  />
                ))}
              </div>
            </div>
            {/* Quick info */}
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedSize && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">
                  {selectedSize}
                </span>
              )}
              {selectedFlavor && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">
                  {selectedFlavor}
                </span>
              )}
              <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">
                {selectedBox}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground">
                x{quantity}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: Dynamic Options Panel */}
        <div className="lg:w-7/12 flex flex-col gap-6">
          {/* 1. Main Configuration */}
          <section className="p-5 rounded-xl border border-border bg-card">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground mb-5">
              <Package className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
              Configuration principale
            </h2>

            {/* Size */}
            {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
              <div className="mb-5">
                <label className="block text-sm font-medium text-foreground mb-2">Taille</label>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.sizes.map((size, i) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        selectedSize === size
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:border-primary/50"
                      }`}
                    >
                      {size}
                      {i > 0 && (
                        <span className="ml-1.5 text-xs opacity-70">+{i * 50}%</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-foreground mb-2">Quantite</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-border bg-card text-foreground flex items-center justify-center hover:bg-secondary transition-colors text-lg font-medium"
                >
                  -
                </button>
                <span className="text-lg font-semibold text-foreground w-10 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-border bg-card text-foreground flex items-center justify-center hover:bg-secondary transition-colors text-lg font-medium"
                >
                  +
                </button>
              </div>
            </div>

            {/* Shape */}
            <div className="mb-5">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                <Shapes className="w-4 h-4" style={{ color: "var(--sweetcraft-pink)" }} />
                Forme
              </label>
              <div className="flex flex-wrap gap-2">
                {SHAPES.map((shape) => (
                  <button
                    key={shape}
                    onClick={() => setSelectedShape(shape)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                      selectedShape === shape
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    {shape}
                  </button>
                ))}
              </div>
            </div>

            {/* Flavor */}
            {selectedProduct.flavors && selectedProduct.flavors.length > 0 && (
              <div className="mb-5">
                <label className="block text-sm font-medium text-foreground mb-2">Saveur</label>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.flavors.map((flavor) => (
                    <button
                      key={flavor}
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        selectedFlavor === flavor
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:border-primary/50"
                      }`}
                    >
                      {flavor}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Box Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Type de boite</label>
              <div className="flex flex-wrap gap-2">
                {BOX_TYPES.map((box) => {
                  const extra =
                    box === "Coffret luxe" ? 3000 : box === "Panier garni" ? 2500 : box === "Boite a fenetre" ? 1500 : 0
                  return (
                    <button
                      key={box}
                      onClick={() => setSelectedBox(box)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        selectedBox === box
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:border-primary/50"
                      }`}
                    >
                      {box}
                      {extra > 0 && (
                        <span className="ml-1.5 text-xs opacity-70">+{formatCFA(extra)}</span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          {/* 2. Colors */}
          <section className="p-5 rounded-xl border border-border bg-card">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground mb-4">
              <Palette className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
              Couleurs
            </h2>
            {[
              { label: "Couleur principale", value: mainColor, setter: setMainColor },
              { label: "Couleur secondaire", value: secondaryColor, setter: setSecondaryColor },
              { label: "Ruban / Fond", value: ribbonColor, setter: setRibbonColor },
            ].map(({ label, value, setter }) => (
              <div key={label} className="mb-4 last:mb-0">
                <label className="block text-sm font-medium text-foreground mb-2">{label}</label>
                <div className="flex flex-wrap gap-2.5">
                  {COLORS.map((color) => (
                    <button
                      key={`${label}-${color.name}`}
                      onClick={() => setter(color.value)}
                      className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center ${
                        value === color.value ? "border-foreground scale-110 shadow-md" : "border-border hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                      aria-label={`${label}: ${color.name}`}
                    >
                      {value === color.value && (
                        <CheckCircle
                          className="w-4 h-4"
                          style={{
                            color: color.value === "#FFFFFF" || color.value === "#FFB74D" ? "#333" : "#fff",
                          }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* 3. Custom Text */}
          <section className="p-5 rounded-xl border border-border bg-card">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground mb-4">
              <Type className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
              Message personnalise
            </h2>

            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-2">
                Texte principal
              </label>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ex: Joyeux Anniversaire Marie !"
                maxLength={50}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <p className="text-xs text-muted-foreground mt-1">{message.length}/50 caracteres</p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-2">
                Message de la carte (optionnel)
              </label>
              <textarea
                value={cardMessage}
                onChange={(e) => setCardMessage(e.target.value)}
                placeholder="Ecrivez un message pour la carte accompagnant le produit..."
                maxLength={200}
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">{cardMessage.length}/200 caracteres</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Police</label>
              <div className="flex flex-wrap gap-2">
                {FONTS.map((font) => (
                  <button
                    key={font.name}
                    onClick={() => setSelectedFont(font)}
                    className={`px-4 py-2 rounded-lg text-sm border transition-all ${
                      selectedFont.name === font.name
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                    style={{ fontFamily: font.family }}
                  >
                    {font.name}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Image / Logo Upload */}
          <section className="p-5 rounded-xl border border-border bg-card">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground mb-4">
              <Upload className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
              Image / Logo
            </h2>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />

            {logoPreview ? (
              <div className="flex items-center gap-4">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-border">
                  <Image src={logoPreview} alt="Logo telecharge" fill className="object-contain bg-white" />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-foreground font-medium">Image ajoutee</p>
                  <button
                    onClick={() => {
                      setLogoPreview(null)
                      if (fileInputRef.current) fileInputRef.current.value = ""
                    }}
                    className="flex items-center gap-1 text-sm text-destructive hover:underline"
                  >
                    <X className="w-4 h-4" />
                    Supprimer
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-10 border-2 border-dashed border-border rounded-xl flex flex-col items-center gap-2 text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
              >
                <Upload className="w-8 h-8" />
                <span className="text-sm font-medium">Cliquez pour telecharger un logo ou une photo</span>
                <span className="text-xs">PNG, JPG, SVG - Max 5 Mo</span>
              </button>
            )}
          </section>

          {/* 5. Extras */}
          <section className="p-5 rounded-xl border border-border bg-card">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground mb-4">
              <Sparkles className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
              Options supplementaires
            </h2>

            <div className="flex flex-col gap-3">
              {[
                {
                  label: "Livraison express",
                  desc: "Recevez votre commande en 24h",
                  price: 3000,
                  icon: Truck,
                  checked: expressDelivery,
                  toggle: () => setExpressDelivery(!expressDelivery),
                },
                {
                  label: "Emballage premium",
                  desc: "Coffret cadeau avec ruban de luxe",
                  price: 2000,
                  icon: Gift,
                  checked: premiumPackaging,
                  toggle: () => setPremiumPackaging(!premiumPackaging),
                },
                {
                  label: "Livraison urgente",
                  desc: "Livraison dans les 4 heures",
                  price: 5000,
                  icon: Truck,
                  checked: urgentDelivery,
                  toggle: () => setUrgentDelivery(!urgentDelivery),
                },
                {
                  label: "Decoration supplementaire",
                  desc: "Fleurs en sucre et finitions dorees",
                  price: 2500,
                  icon: Sparkles,
                  checked: extraDecoration,
                  toggle: () => setExtraDecoration(!extraDecoration),
                },
              ].map(({ label, desc, price, icon: Icon, checked, toggle }) => (
                <button
                  key={label}
                  onClick={toggle}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                    checked ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0 ${
                      checked ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{label}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                  <span
                    className="text-sm font-semibold whitespace-nowrap"
                    style={{ color: "var(--sweetcraft-pink)" }}
                  >
                    +{formatCFA(price)}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* 6. Date & Time */}
          <section className="p-5 rounded-xl border border-border bg-card">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground mb-4">
              <Calendar className="w-5 h-5" style={{ color: "var(--sweetcraft-pink)" }} />
              Date et heure
            </h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-foreground mb-2">
                  <Calendar className="inline w-3.5 h-3.5 mr-1.5 opacity-50" />
                  Date de livraison
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-foreground mb-2">
                  <Clock className="inline w-3.5 h-3.5 mr-1.5 opacity-50" />
                  Heure de retrait
                </label>
                <input
                  type="time"
                  value={deliveryTime}
                  onChange={(e) => setDeliveryTime(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* =============================== */}
      {/* AREA 3: Dynamic Summary (Sticky) */}
      {/* =============================== */}
      <div className="sticky bottom-0 -mx-4 md:-mx-10 lg:-mx-20 px-4 md:px-10 lg:px-20 py-4 bg-card border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Summary details */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="font-semibold text-foreground">{selectedProduct.name}</span>
              <span className="text-muted-foreground">
                {selectedSize && `${selectedSize}`}
                {selectedFlavor && ` - ${selectedFlavor}`}
              </span>
              {message && (
                <span className="text-muted-foreground truncate max-w-[180px]">
                  {'"'}{message}{'"'}
                </span>
              )}
              {premiumPackaging && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                  Premium
                </span>
              )}
              {deliveryDate && (
                <span className="text-muted-foreground text-xs">{deliveryDate}</span>
              )}
            </div>
            <p className="mt-1">
              <span className="text-xs text-muted-foreground">Quantite : {quantity} | </span>
              <span
                className="text-lg font-bold bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--sweetcraft-gradient)" }}
              >
                {formatCFA(totalPrice)}
              </span>
            </p>
          </div>

          {/* Add to cart button */}
          <button
            onClick={handleAddToCart}
            disabled={added}
            className={`flex items-center justify-center gap-3 px-8 py-3.5 rounded-xl text-base font-bold text-white transition-all whitespace-nowrap flex-shrink-0 ${
              added ? "bg-green-500" : "hover:opacity-90 hover:shadow-lg"
            }`}
            style={!added ? { background: "var(--sweetcraft-gradient)" } : {}}
          >
            {added ? (
              <>
                <CheckCircle className="w-5 h-5" />
                Ajoute au panier !
              </>
            ) : (
              <>
                <ShoppingCart className="w-5 h-5" />
                Ajouter au panier - {formatCFA(totalPrice)}
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  )
}
