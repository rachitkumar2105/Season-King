import teaDarjeeling from "@/assets/tea-darjeeling.jpg";
import teaAssam from "@/assets/tea-assam.jpg";
import teaGreen from "@/assets/tea-green.jpg";
import teaMasala from "@/assets/tea-masala.jpg";
import teaWhite from "@/assets/tea-white.jpg";
import teaOolong from "@/assets/tea-oolong.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  pricePerKg: number;
  image: string;
  origin: string;
  category: string;
  minOrder: number;
  benefits: string[];
}

export const products: Product[] = [
  {
    id: "darjeeling-ftgfop",
    name: "Darjeeling FTGFOP",
    description: "The champagne of teas. First flush, hand-picked from the misty hills of Darjeeling. Delicate muscatel flavor with floral notes.",
    pricePerKg: 2800,
    image: teaDarjeeling,
    origin: "Darjeeling, West Bengal",
    category: "Black Tea",
    minOrder: 1,
    benefits: ["Rich in antioxidants", "Supports cardiovascular health", "Improves mental alertness"],
  },
  {
    id: "assam-ctc",
    name: "Assam CTC Premium",
    description: "Bold, malty, and full-bodied. Premium CTC grade from the lush Assam valley. Perfect for a strong morning cup.",
    pricePerKg: 800,
    image: teaAssam,
    origin: "Assam, Northeast India",
    category: "Black Tea",
    minOrder: 5,
    benefits: ["High caffeine content", "Aids digestion", "Rich in polyphenols"],
  },
  {
    id: "green-himalayan",
    name: "Himalayan Green Tea",
    description: "Light and refreshing green tea from organic estates. Pan-fired for a clean, vegetal taste with subtle sweetness.",
    pricePerKg: 1800,
    image: teaGreen,
    origin: "Kangra Valley, Himachal Pradesh",
    category: "Green Tea",
    minOrder: 1,
    benefits: ["Weight management", "Rich in catechins", "Boosts metabolism"],
  },
  {
    id: "masala-chai",
    name: "Royal Masala Chai Blend",
    description: "A traditional spiced tea blend with cardamom, cinnamon, ginger, and cloves. The authentic taste of Indian chai.",
    pricePerKg: 1200,
    image: teaMasala,
    origin: "Kolkata, West Bengal",
    category: "Spiced Tea",
    minOrder: 2,
    benefits: ["Anti-inflammatory", "Aids digestion", "Immune boosting spices"],
  },
  {
    id: "white-silver-needle",
    name: "Silver Needle White Tea",
    description: "Rare and delicate white tea made from unopened buds. Subtle, sweet flavor with a silky smooth finish.",
    pricePerKg: 4500,
    image: teaWhite,
    origin: "Nilgiri Hills, Tamil Nadu",
    category: "White Tea",
    minOrder: 0.5,
    benefits: ["Highest antioxidant content", "Anti-aging properties", "Skin health"],
  },
  {
    id: "oolong-premium",
    name: "Nilgiri Oolong Reserve",
    description: "Semi-oxidized oolong tea with a complex flavor profile. Notes of honey, fruit, and toasted grain.",
    pricePerKg: 3200,
    image: teaOolong,
    origin: "Nilgiri Hills, Tamil Nadu",
    category: "Oolong Tea",
    minOrder: 1,
    benefits: ["Promotes fat burning", "Improves brain function", "Supports bone health"],
  },
];
