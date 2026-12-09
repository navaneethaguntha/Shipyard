// app/data/products.ts

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  image: string;
  rating: number;
  badge?: string;
  description: string;
  specs: string[];
  // app/data/products.ts
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    image: "/Shipyard/products/waverunner.jpg",
    // app/data/products.ts

    rating: 4.6,
    badge: "POPULAR",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    image: "/Shipyard/products/pulsebuds.jpg",
    rating: 4.7,
    badge: "NEW",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy off-road shoes for rough terrain.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4bb58c",
    image: "/Shipyard/products/trailblazer.jpg",
    rating: 4.4,
    description:
      "Rugged lugged outsole with reinforced toe protection for wet and rocky trails.",
    specs: ["Vibram-style grip", "Water-repellent mesh", "360g per shoe", "Rock plate"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "A pocket speaker that fills a room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#ff7a59",
    image: "/Shipyard/products/echospeaker.jpg",
    rating: 4.2,
    description:
      "360-degree portable Bluetooth speaker with 12-hour playtime and stereo pairing.",
    specs: ["360° sound", "12h battery", "Bluetooth 5.3", "IP67 waterproof"],
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    tagline: "A smartwatch that tracks everything.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#3b82f6",
    image: "/Shipyard/products/smartwatch.jpg",
    rating: 4.8,
    badge: "TOP RATED",
    description:
      "Always-on AMOLED display with built-in GPS, heart rate zones, and 7-day battery.",
    specs: ["AMOLED display", "Built-in GPS", "7-day battery", "5ATM water resistance"],
  },
  {
    id: "focus-band",
    name: "Focus Band",
    tagline: "A minimalist fitness tracker.",
    price: 69,
    category: "Wearables",
    emoji: "📿",
    accent: "#14b8a6",
    image: "/Shipyard/products/focusband.jpg",
    rating: 4.1,
    description:
      "Screen-free lightweight band for sleep recovery, steps, and silent morning alarms.",
    specs: ["14-day battery", "Sleep & HRV tracking", "22g weight", "Interchangeable strap"],
  },
  {
    id: "power-brick",
    name: "Power Brick",
    tagline: "A fast charger for every device.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#f59e0b",
    image: "/Shipyard/products/powerbrick.jpg",
    rating: 4.5,
    description:
      "10,000mAh GaN power bank with dual USB-C fast charging for laptops and phones.",
    specs: ["10,000mAh capacity", "45W USB-C PD", "LED battery readout", "Pocket-sized"],
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    tagline: "A tiny action camera for any adventure.",
    price: 119,
    category: "Gadgets",
    emoji: "📷",
    accent: "#ec4899",
    image: "/Shipyard/products/clipcam.jpg",
    rating: 4.3,
    badge: "NEW",
    description:
      "Magnetic thumb-sized 4K camera that clips onto jackets, helmets, or bike bars.",
    specs: ["4K 60fps video", "Magnetic mount", "Horizon stabilization", "64GB built-in"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}