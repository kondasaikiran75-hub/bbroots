import type { StaticImageData } from "next/image";

import honeyImage from "../app/Images/BB-Roots-Honey.jpg";
import gheeImage from "../app/Images/BB-Roots-Ghee.jpg";
import moringaImage from "../app/Images/BB-Roots-Moringa.jpg";
import curryLeavesImage from "../app/Images/BB-Roots-Curry-Leaves.jpg";
import logoImage from "../app/Images/bbrootsLogo.png";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: StaticImageData;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Natural Honey",
    category: "Natural Sweeteners",
    price: 299,
    image: honeyImage,
    description: "Pure and natural honey",
  },
  {
    id: 2,
    name: "Pure Desi Ghee",
    category: "Traditional Foods",
    price: 649,
    image: gheeImage,
    description: "Traditional desi ghee",
  },
  {
    id: 3,
    name: "Moringa Leaf Powder",
    category: "Herbal Powders",
    price: 199,
    image: moringaImage,
    description: "Natural moringa leaf powder",
  },
  {
    id: 4,
    name: "Curry Leaves Powder",
    category: "Herbal Powders",
    price: 179,
    image: curryLeavesImage,
    description: "Traditional curry leaves powder",
  },
  {
    id: 5,
    name: "Tea Powder",
    category: "Beverages",
    price: 249,
    image: logoImage,
    description: "Rich and flavorful tea powder",
  },
  {
    id: 6,
    name: "Oat Balls",
    category: "Healthy Snacks",
    price: 229,
    image: logoImage,
    description: "Wholesome oat-based snacks",
  },
];