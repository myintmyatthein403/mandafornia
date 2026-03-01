import { Product } from "@/store/use-cart";

export interface EnhancedProduct extends Product {
  images: string[];
  description: string;
  isOfficial: boolean;
}

export const PRODUCTS: EnhancedProduct[] = [
  {
    id: "fig-1",
    name: "Cyber-Guardian 1/6 Scale Figure",
    price: 285,
    category: "Figures",
    image: "https://images.unsplash.com/photo-1558060308-d1a119a30133?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1558060308-d1a119a30133?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608889175123-8ee362201f81?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Official limited edition 1/6 scale articulated figure. Featuring high-fidelity detail, magnetic accessories, and LED light-up features. US Licensed product.",
    isOfficial: true,
  },
  {
    id: "fig-sup",
    name: "Man of Steel: 1/6 Scale Heritage Edition",
    price: 350,
    category: "Figures",
    image: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608889175123-8ee362201f81?q=80&w=800&auto=format&fit=crop"
    ],
    description: "The definitive Man of Steel collectible. This 1/6 scale masterpiece features a custom-tailored heritage suit, hand-sculpted likeness, and a specialized display base. Official US Licensed high-end figure.",
    isOfficial: true,
  },
  {
    id: "com-1",
    name: "Nebula Knights #1 - CGC 9.8",
    price: 150,
    category: "Comics",
    image: "https://images.unsplash.com/photo-1588497859490-85d1c17db96d?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1588497859490-85d1c17db96d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=800&auto=format&fit=crop"
    ],
    description: "First appearance of the Void Runner. Professionally graded by CGC at 9.8 Near Mint/Mint condition. White pages. A true collector's centerpiece.",
    isOfficial: true,
  },
  {
    id: "app-1",
    name: "Titan Archive Tech-Hoodie",
    price: 85,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Heavyweight 450GSM cotton fleece. 2026 oversized silhouette with high-density cultural embroidery and hidden utility pockets. Official Archive Merch.",
    isOfficial: true,
  },
  {
    id: "fig-2",
    name: "Ronin Samurai - Deluxe Edition",
    price: 320,
    category: "Figures",
    image: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594736223564-9ce92e811ca1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534612851445-9fd21b43721b?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Master-grade deluxe figure including authentic fabric clothing, 3 interchangeable heads, and a custom diorayma base. Competitive pricing for US collectors.",
    isOfficial: true,
  },
  {
    id: "com-2",
    name: "Vanguard Legacy #15 - Variant Cover",
    price: 45,
    category: "Comics",
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579613135048-aa7ef8aa3ff1?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Rare 1:50 variant cover art. Bagged and boarded. Direct from US publisher archives. Essential for completeness hunters.",
    isOfficial: true,
  },
  {
    id: "app-2",
    name: "Neo-City Graphic Tee",
    price: 35,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"
    ],
    description: "100% Organic pre-shrunk cotton. Features 2026 trend glow-in-the-dark ink and architectural blueprint graphics of the future US metropolis.",
    isOfficial: true,
  },
  {
    id: "fig-3",
    name: "Mecha-Unit 04: Statuette",
    price: 195,
    category: "Figures",
    image: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Polystone resin statuette. Hand-painted with weathered metallic finish. Official partnership with US Mecha Design Studio.",
    isOfficial: true,
  },
  {
    id: "com-3",
    name: "Infinity Paradox - Hardcover Vol 1",
    price: 60,
    category: "Comics",
    image: "https://images.unsplash.com/photo-1592492159418-39f319320569?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1592492159418-39f319320569?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1635492491273-455af7728453?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Premium oversized hardcover collecting issues #1-12. Includes exclusive concept art and creator commentary. US Standard Edition.",
    isOfficial: true,
  },
];
