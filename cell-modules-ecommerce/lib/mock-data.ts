export interface Product {
  id: string
  name: string
  brand: string
  model: string
  category: "pantalla" | "bateria" | "camara" | "flex" | "altavoz" | "microfono"
  condition: "nuevo" | "usado" | "reacondicionado"
  price: number
  originalPrice?: number
  stock: number
  images: string[]
  description: string
  specifications: Record<string, string>
  featured: boolean
  discount?: number
}

export interface CartItem extends Product {
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: "pendiente" | "procesando" | "enviado" | "entregado" | "cancelado"
  customerInfo: {
    name: string
    email: string
    phone: string
    address: string
  }
  createdAt: Date
}

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Pantalla LCD iPhone 14 Pro",
    brand: "Apple",
    model: "iPhone 14 Pro",
    category: "pantalla",
    condition: "nuevo",
    price: 89900,
    originalPrice: 109900,
    stock: 15,
    images: ["/iphone-14-pro-lcd-screen-replacement-black.png", "/iphone-14-pro-lcd-screen-side-view.png"],
    description:
      "Pantalla LCD original para iPhone 14 Pro. Incluye digitalizador táctil y marco. Compatible con Face ID.",
    specifications: {
      Resolución: "2556 x 1179 píxeles",
      Tamaño: "6.1 pulgadas",
      Tecnología: "Super Retina XDR OLED",
      Compatibilidad: "iPhone 14 Pro",
      Garantía: "6 meses",
    },
    featured: true,
    discount: 18,
  },
  {
    id: "2",
    name: "Batería Samsung Galaxy S23",
    brand: "Samsung",
    model: "Galaxy S23",
    category: "bateria",
    condition: "nuevo",
    price: 45900,
    stock: 28,
    images: ["/samsung-galaxy-s23-battery-replacement.png", "/samsung-galaxy-s23-battery-with-connector.png"],
    description: "Batería de repuesto para Samsung Galaxy S23. Capacidad original de 3900mAh con certificación CE.",
    specifications: {
      Capacidad: "3900mAh",
      Voltaje: "3.85V",
      Tipo: "Li-ion",
      Compatibilidad: "Samsung Galaxy S23",
      Garantía: "12 meses",
    },
    featured: true,
  },
  {
    id: "3",
    name: "Cámara Trasera Xiaomi Redmi Note 12",
    brand: "Xiaomi",
    model: "Redmi Note 12",
    category: "camara",
    condition: "nuevo",
    price: 32900,
    stock: 12,
    images: ["/xiaomi-redmi-note-12-rear-camera-module.png", "/xiaomi-redmi-note-12-camera-lens-close-up.png"],
    description: "Módulo de cámara trasera principal para Xiaomi Redmi Note 12. Sensor de 50MP con estabilización.",
    specifications: {
      Resolución: "50MP",
      Apertura: "f/1.8",
      Estabilización: "EIS",
      Compatibilidad: "Redmi Note 12",
      Garantía: "3 meses",
    },
    featured: false,
  },
  {
    id: "4",
    name: "Flex de Carga iPhone 13",
    brand: "Apple",
    model: "iPhone 13",
    category: "flex",
    condition: "nuevo",
    price: 28900,
    stock: 35,
    images: ["/iphone-13-charging-port-flex-cable.png", "/iphone-13-lightning-connector-flex.png"],
    description: "Cable flex del puerto de carga Lightning para iPhone 13. Incluye micrófono y antena.",
    specifications: {
      Conector: "Lightning",
      Funciones: "Carga, datos, micrófono",
      Compatibilidad: "iPhone 13",
      Material: "Cobre flexible",
      Garantía: "6 meses",
    },
    featured: true,
  },
  {
    id: "5",
    name: "Altavoz Auricular Huawei P40",
    brand: "Huawei",
    model: "P40",
    category: "altavoz",
    condition: "reacondicionado",
    price: 18900,
    originalPrice: 24900,
    stock: 8,
    images: ["/huawei-p40-earpiece-speaker.png", "/huawei-p40-speaker-grille.png"],
    description: "Altavoz auricular para Huawei P40. Reacondicionado y probado. Calidad de sonido garantizada.",
    specifications: {
      Tipo: "Auricular",
      Impedancia: "8Ω",
      Potencia: "1W",
      Compatibilidad: "Huawei P40",
      Estado: "Reacondicionado",
    },
    featured: false,
    discount: 24,
  },
  {
    id: "6",
    name: "Pantalla AMOLED Samsung A54",
    brand: "Samsung",
    model: "Galaxy A54",
    category: "pantalla",
    condition: "nuevo",
    price: 67900,
    stock: 22,
    images: ["/samsung-galaxy-a54-amoled-display.png", "/samsung-galaxy-a54-screen-replacement.png"],
    description: "Pantalla AMOLED original para Samsung Galaxy A54. Colores vibrantes y alta definición.",
    specifications: {
      Resolución: "2340 x 1080 píxeles",
      Tamaño: "6.4 pulgadas",
      Tecnología: "Super AMOLED",
      "Tasa de refresco": "120Hz",
      Garantía: "6 meses",
    },
    featured: true,
  },
]

export const categories = [
  { id: "pantalla", name: "Pantallas", icon: "📱" },
  { id: "bateria", name: "Baterías", icon: "🔋" },
  { id: "camara", name: "Cámaras", icon: "📷" },
  { id: "flex", name: "Flex", icon: "🔌" },
  { id: "altavoz", name: "Altavoces", icon: "🔊" },
  { id: "microfono", name: "Micrófonos", icon: "🎤" },
]

export const brands = ["Apple", "Samsung", "Xiaomi", "Huawei", "OnePlus", "Google", "Motorola", "LG", "Sony"]

export const conditions = [
  { id: "nuevo", name: "Nuevo" },
  { id: "usado", name: "Usado" },
  { id: "reacondicionado", name: "Reacondicionado" },
]
