export interface Product {
  id: number
  name: string
  category: string
  location: string
  tag: string
  price: number
  image: string
  description: string
  preparationTime: string
  available: boolean
  customizable: boolean
  flavors?: string[]
  sizes?: string[]
}

export const products: Product[] = [
  {
    id: 1,
    name: "Croissant au Beurre",
    category: "Croissants",
    location: "Patisserie Artisanale",
    tag: "Populaire",
    price: 750,
    image: "/images/pastries/croissant.jpg",
    description:
      "Un croissant feuillete au beurre frais, dore a la perfection. Croustillant a l'exterieur, moelleux a l'interieur. Prepare chaque matin avec des ingredients selectionnes.",
    preparationTime: "30 min",
    available: true,
    customizable: false,
  },
  {
    id: 2,
    name: "Assortiment de Macarons",
    category: "Chocolats",
    location: "Maison du Macaron",
    tag: "Bestseller",
    price: 4500,
    image: "/images/pastries/macarons.jpg",
    description:
      "Un coffret de macarons artisanaux aux saveurs variees : pistache, framboise, chocolat, vanille, caramel et citron. Parfait pour offrir ou se faire plaisir.",
    preparationTime: "2h",
    available: true,
    customizable: true,
    flavors: ["Pistache", "Framboise", "Chocolat", "Vanille", "Caramel", "Citron"],
    sizes: ["6 pieces", "12 pieces", "24 pieces"],
  },
  {
    id: 3,
    name: "Eclair au Chocolat",
    category: "Chocolats",
    location: "Atelier du Chocolat",
    tag: "Populaire",
    price: 1200,
    image: "/images/pastries/eclair.jpg",
    description:
      "Un eclair garni de creme patissiere au chocolat noir intense, recouvert d'un glacage brillant. Un classique de la patisserie francaise.",
    preparationTime: "45 min",
    available: true,
    customizable: false,
  },
  {
    id: 4,
    name: "Tarte aux Fruits",
    category: "Tartes",
    location: "Jardin des Saveurs",
    tag: "Nouveau",
    price: 3500,
    image: "/images/pastries/tart.jpg",
    description:
      "Une tarte aux fruits frais de saison sur une creme patissiere onctueuse et un fond de pate sablee croustillant. Decoree avec soin.",
    preparationTime: "1h30",
    available: true,
    customizable: true,
    flavors: ["Fruits rouges", "Fruits tropicaux", "Agrumes", "Fruits de saison"],
    sizes: ["Individuelle", "4 personnes", "8 personnes"],
  },
  {
    id: 5,
    name: "Tiramisu",
    category: "Gateaux",
    location: "Dolce Vita",
    tag: "Populaire",
    price: 5000,
    image: "/images/pastries/tiramisu.jpg",
    description:
      "Un tiramisu onctueux aux couches de mascarpone, biscuits imbibes de cafe et saupoudre de cacao. La recette italienne authentique revisitee par nos patissiers.",
    preparationTime: "3h",
    available: true,
    customizable: true,
    flavors: ["Classique Cafe", "Chocolat", "Fruits rouges", "Speculoos"],
    sizes: ["Individuel", "4 personnes", "8 personnes", "12 personnes"],
  },
  {
    id: 6,
    name: "Cupcakes Vanille",
    category: "Gateaux",
    location: "Sweet Dreams",
    tag: "Nouveau",
    price: 1500,
    image: "/images/pastries/cupcakes.jpg",
    description:
      "Des cupcakes moelleux a la vanille, couronnes d'un genereux topping de creme au beurre. Parfaits pour les fetes, anniversaires et evenements.",
    preparationTime: "1h",
    available: true,
    customizable: true,
    flavors: ["Vanille", "Chocolat", "Red Velvet", "Citron", "Fraise"],
    sizes: ["Lot de 6", "Lot de 12", "Lot de 24"],
  },
  {
    id: 7,
    name: "Pain au Chocolat",
    category: "Croissants",
    location: "Boulangerie Parisienne",
    tag: "Populaire",
    price: 850,
    image: "/images/pastries/pain-chocolat.jpg",
    description:
      "Une viennoiserie feuilletee garnie de deux barres de chocolat noir fondant. Cuit chaque matin pour un gout incomparable.",
    preparationTime: "30 min",
    available: true,
    customizable: false,
  },
  {
    id: 8,
    name: "Gateau de Mariage",
    category: "Mariage",
    location: "SweetCraft Atelier",
    tag: "Premium",
    price: 75000,
    image: "/images/pastries/wedding-cake.jpg",
    description:
      "Un gateau de mariage sur mesure a trois etages, decore de fleurs en sucre et de finitions dorees. Entierement personnalisable selon vos envies et votre theme.",
    preparationTime: "3 jours",
    available: true,
    customizable: true,
    flavors: ["Vanille", "Chocolat", "Fruits rouges", "Citron", "Caramel"],
    sizes: ["2 etages (30 parts)", "3 etages (60 parts)", "4 etages (100 parts)"],
  },
  {
    id: 9,
    name: "Cinnamon Rolls",
    category: "Pains",
    location: "Le Fournil Dore",
    tag: "Tendance",
    price: 2000,
    image: "/images/pastries/cinnamon-rolls.jpg",
    description:
      "Des rolls a la cannelle moelleux et parfumes, nappes d'un glacage au fromage frais. Un delice venu d'Amerique du Nord, revisite a la francaise.",
    preparationTime: "2h",
    available: true,
    customizable: false,
  },
  {
    id: 10,
    name: "Mille-feuille",
    category: "Tartes",
    location: "Patisserie Royale",
    tag: "Bestseller",
    price: 3000,
    image: "/images/pastries/mille-feuille.jpg",
    description:
      "Un mille-feuille aux trois couches de pate feuilletee croustillante, alternees de creme patissiere a la vanille. Glace a la main.",
    preparationTime: "2h",
    available: true,
    customizable: false,
  },
]

export function getProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id)
}

export function formatCFA(price: number): string {
  return price.toLocaleString("fr-FR") + " FCFA"
}
