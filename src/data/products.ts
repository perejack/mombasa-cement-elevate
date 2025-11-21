export interface Product {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  description: string;
  features: string[];
  uses: string;
}

export const products: Product[] = [
  {
    id: "kp-silver",
    name: "KP-SILVER",
    imageUrl: "https://www.mombasacement.com/KP-Silver2.png",
    price: 650,
    description: "Pozzolanic Cement CEM IV/B (P) 32.5N as per KS EAS 18-1:2017.",
    features: [
      "Consistent quality",
      "Clinker + natural pozzolana + gypsum + limestone",
      "Low heat of hydration",
      "Strong bonding",
      "Easy to mix and apply",
      "Smooth plastering"
    ],
    uses: "General construction, masonry mortars, plastering, slabs, domestic floors, block making, and mass concreting."
  },
  {
    id: "kp-gold",
    name: "KP-GOLD",
    imageUrl: "https://omojja.com/cdn/shop/products/Nyumbacement_32.5R.png?v=1650036565",
    price: 680,
    description: "Portland Pozzolana Cement (PPC) CEM II/B-P 32.5R.",
    features: [
      "Consistent quality",
      "Low heat of hydration",
      "Fast setting",
      "Smooth application and strong bonding"
    ],
    uses: "General construction, water retaining structures, foundations, slabs, beams, masonry mortars, plastering, block making, grouting."
  },
  {
    id: "kp-diamond",
    name: "KP-DIAMOND",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrtAFD3EfZHSii4Qk4E60PsxPNf0qcebVyRw&s",
    price: 720,
    description: "Portland Cement (PC) CEM I 42.5N.",
    features: [
      "High strength",
      "Clinker + gypsum",
      "Less cement required in strong mixes",
      "Environmentally friendly"
    ],
    uses: "High-strength concrete, RCC works, precast concrete, high-rise buildings, bridges, dams, reservoirs, road construction."
  },
  {
    id: "kp-super-gold",
    name: "KP-SUPER GOLD",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoUZksL5jSfG4V2K4JMXJYFHHJVzcm8CTkug&s",
    price: 750,
    description: "Portland Pozzolana Cement (PPC) CEM II A-P 42.5N.",
    features: [
      "Consistent quality",
      "Low heat of hydration",
      "Easy mixing",
      "Smooth plastering"
    ],
    uses: "High-rise buildings, mass concreting, civil works, reinforced concrete, precast, roads, bridges, dams, and mega projects."
  },
  {
    id: "kp-platinum",
    name: "KP-PLATINUM",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj0mrfBaAx19IYVeUN7nq4kZjZO6308OoONA&s",
    price: 780,
    description: "Portland Cement (PC) CEM I 52.5N.",
    features: [
      "Very high strength",
      "Clinker + gypsum mix",
      "Rapid hardening (high early strength)"
    ],
    uses: "Heavy-duty industrial floors, precast beams, post-tensioned slabs, bridges, dams, viaducts, windmill foundations, and mega structural work."
  }
];
