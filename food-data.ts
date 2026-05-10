export type Category = 
  | "ayam" 
  | "minuman" 
  | "dessert" 
  | "cafe" 
  | "roti" 
  | "nasi" 
  | "mie" 
  | "snack";

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  rating: number;
  reviewCount: number;
  restaurant: Restaurant;
  isPopular?: boolean;
  isNew?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  address: string;
  distance: string;
  rating: number;
  priceRange: "murah" | "sedang" | "mahal";
  openHours: string;
  categories: Category[];
}

export const categories: { id: Category; name: string; icon: string }[] = [
  { id: "ayam", name: "Ayam", icon: "🍗" },
  { id: "nasi", name: "Nasi", icon: "🍚" },
  { id: "mie", name: "Mie", icon: "🍜" },
  { id: "minuman", name: "Minuman", icon: "🧋" },
  { id: "dessert", name: "Dessert", icon: "🍨" },
  { id: "cafe", name: "Cafe", icon: "☕" },
  { id: "roti", name: "Roti", icon: "🥐" },
  { id: "snack", name: "Snack", icon: "🍟" },
];

export const priceRanges = [
  { id: "murah", name: "Murah", range: "< Rp 20.000" },
  { id: "sedang", name: "Sedang", range: "Rp 20.000 - 50.000" },
  { id: "mahal", name: "Mahal", range: "> Rp 50.000" },
];

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Warung Ayam Geprek Bu Sri",
    image: "/images/warung.jpg",
    address: "Jl. Telekomunikasi No. 1, dekat Gerbang Tel-U",
    distance: "200m",
    rating: 4.8,
    priceRange: "murah",
    openHours: "10:00 - 21:00",
    categories: ["ayam", "nasi"],
  },
  {
    id: "2",
    name: "Kopi Kenangan",
    image: "/images/cafe-interior.jpg",
    address: "Jl. Sukabirus No. 15",
    distance: "350m",
    rating: 4.6,
    priceRange: "sedang",
    openHours: "08:00 - 22:00",
    categories: ["cafe", "minuman", "roti"],
  },
  {
    id: "3",
    name: "Mie Ayam Pak Kumis",
    image: "/images/warung.jpg",
    address: "Jl. PGA Raya No. 8",
    distance: "500m",
    rating: 4.7,
    priceRange: "murah",
    openHours: "07:00 - 20:00",
    categories: ["mie", "ayam"],
  },
  {
    id: "4",
    name: "Sweet Corner Dessert",
    image: "/images/cafe-interior.jpg",
    address: "Jl. Telekomunikasi No. 23",
    distance: "150m",
    rating: 4.5,
    priceRange: "sedang",
    openHours: "11:00 - 22:00",
    categories: ["dessert", "minuman"],
  },
  {
    id: "5",
    name: "Bakso Malang Cak Eko",
    image: "/images/warung.jpg",
    address: "Jl. Sukapura No. 45",
    distance: "600m",
    rating: 4.9,
    priceRange: "murah",
    openHours: "10:00 - 21:00",
    categories: ["mie", "snack"],
  },
  {
    id: "6",
    name: "Roti & Co Bakery",
    image: "/images/cafe-interior.jpg",
    address: "Jl. Bojongsoang No. 12",
    distance: "400m",
    rating: 4.4,
    priceRange: "sedang",
    openHours: "07:00 - 21:00",
    categories: ["roti", "cafe", "minuman"],
  },
];

export const foodItems: FoodItem[] = [
  {
    id: "1",
    name: "Ayam Geprek Sambal Matah",
    description: "Ayam goreng crispy dengan sambal matah khas Bali yang segar dan pedas",
    price: 18000,
    image: "/images/ayam-geprek.jpg",
    category: "ayam",
    rating: 4.9,
    reviewCount: 256,
    restaurant: restaurants[0],
    isPopular: true,
  },
  {
    id: "2",
    name: "Kopi Susu Gula Aren",
    description: "Kopi robusta pilihan dengan susu segar dan gula aren asli",
    price: 22000,
    image: "/images/kopi-susu.jpg",
    category: "minuman",
    rating: 4.7,
    reviewCount: 189,
    restaurant: restaurants[1],
    isPopular: true,
  },
  {
    id: "3",
    name: "Mie Ayam Spesial",
    description: "Mie ayam dengan topping ayam cincang, pangsit goreng, dan bakso",
    price: 20000,
    image: "/images/mie-ayam.jpg",
    category: "mie",
    rating: 4.8,
    reviewCount: 312,
    restaurant: restaurants[2],
    isPopular: true,
  },
  {
    id: "4",
    name: "Es Teler Segar",
    description: "Es teler dengan alpukat, kelapa muda, nangka, dan sirup cocopandan",
    price: 15000,
    image: "/images/es-teler.jpg",
    category: "dessert",
    rating: 4.6,
    reviewCount: 145,
    restaurant: restaurants[3],
  },
  {
    id: "5",
    name: "Roti Bakar Coklat Keju",
    description: "Roti bakar dengan lelehan coklat dan keju mozarella yang gurih",
    price: 18000,
    image: "/images/roti-bakar.jpg",
    category: "roti",
    rating: 4.5,
    reviewCount: 98,
    restaurant: restaurants[5],
    isNew: true,
  },
  {
    id: "6",
    name: "Nasi Goreng Spesial",
    description: "Nasi goreng dengan telur mata sapi, ayam suwir, dan kerupuk",
    price: 22000,
    image: "/images/nasi-goreng.jpg",
    category: "nasi",
    rating: 4.7,
    reviewCount: 203,
    restaurant: restaurants[0],
    isPopular: true,
  },
  {
    id: "7",
    name: "Brown Sugar Boba Milk Tea",
    description: "Milk tea dengan brown sugar dan boba kenyal yang manis legit",
    price: 25000,
    image: "/images/boba-milk-tea.jpg",
    category: "minuman",
    rating: 4.8,
    reviewCount: 278,
    restaurant: restaurants[1],
    isNew: true,
  },
  {
    id: "8",
    name: "Sate Ayam Madura",
    description: "Sate ayam dengan bumbu kacang khas Madura, disajikan dengan lontong",
    price: 25000,
    image: "/images/sate-ayam.jpg",
    category: "ayam",
    rating: 4.6,
    reviewCount: 167,
    restaurant: restaurants[0],
  },
  {
    id: "9",
    name: "Bakso Urat Jumbo",
    description: "Bakso urat ukuran jumbo dengan kuah kaldu sapi yang gurih",
    price: 20000,
    image: "/images/bakso.jpg",
    category: "mie",
    rating: 4.9,
    reviewCount: 289,
    restaurant: restaurants[4],
    isPopular: true,
  },
  {
    id: "10",
    name: "Croissant Butter Premium",
    description: "Croissant dengan butter premium, renyah di luar lembut di dalam",
    price: 28000,
    image: "/images/croissant.jpg",
    category: "roti",
    rating: 4.7,
    reviewCount: 112,
    restaurant: restaurants[5],
    isNew: true,
  },
  {
    id: "11",
    name: "Ayam Geprek Level 5",
    description: "Ayam geprek dengan level pedas maksimal untuk pecinta pedas sejati",
    price: 20000,
    image: "/images/ayam-geprek.jpg",
    category: "ayam",
    rating: 4.5,
    reviewCount: 134,
    restaurant: restaurants[0],
  },
  {
    id: "12",
    name: "Es Kopi Susu Matcha",
    description: "Perpaduan unik kopi susu dengan matcha Jepang premium",
    price: 28000,
    image: "/images/kopi-susu.jpg",
    category: "cafe",
    rating: 4.4,
    reviewCount: 89,
    restaurant: restaurants[1],
    isNew: true,
  },
  {
    id: "13",
    name: "Indomie Goreng Spesial",
    description: "Indomie goreng dengan telur mata sapi, sosis, dan kornet",
    price: 18000,
    image: "/images/indomie-goreng.jpg",
    category: "mie",
    rating: 4.6,
    reviewCount: 234,
    restaurant: restaurants[2],
  },
  {
    id: "14",
    name: "Martabak Manis Keju Coklat",
    description: "Martabak tebal dengan topping keju dan coklat yang melimpah",
    price: 45000,
    image: "/images/martabak.jpg",
    category: "snack",
    rating: 4.8,
    reviewCount: 178,
    restaurant: restaurants[3],
    isPopular: true,
  },
  {
    id: "15",
    name: "Es Campur Spesial",
    description: "Es campur dengan berbagai buah segar, cincau, dan sirup merah",
    price: 15000,
    image: "/images/es-teler.jpg",
    category: "dessert",
    rating: 4.5,
    reviewCount: 123,
    restaurant: restaurants[3],
  },
  {
    id: "16",
    name: "Ayam Bakar Madu",
    description: "Ayam bakar dengan olesan madu manis gurih, disajikan dengan nasi dan lalapan",
    price: 28000,
    image: "/images/ayam-geprek.jpg",
    category: "ayam",
    rating: 4.7,
    reviewCount: 198,
    restaurant: restaurants[0],
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
