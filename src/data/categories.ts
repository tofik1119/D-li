import type {Category} from "@/types/category.ts";

import fastFoodImage from "@/assets/images/categories/fast-food.png"
import pizzaImage from "@/assets/images/categories/pizza.png"
import asianFoodImage from "@/assets/images/categories/asian-food.png"
import alcoholImage from "@/assets/images/categories/alcohol.png"
import productsImage from "@/assets/images/categories/products.png"
import georgianImage from "@/assets/images/categories/georgian.png"

export const categories: Category[] = [
  { id: "fastFood", name: "Fast food", image: fastFoodImage },
  { id: "pizza", name: "Pizza", image: pizzaImage },
  { id: "asianFood", name: "Asian food", image: asianFoodImage },
  { id: "alcohol", name: "Alcohol", image: alcoholImage },
  { id: "products", name: "Products", image: productsImage },
  { id: "georgian", name: "Georgian", image: georgianImage },
  { id: "alcohol1", name: "Alcohol", image: alcoholImage },
  { id: "products1", name: "Products", image: productsImage },
  { id: "asianFood1", name: "Asian food", image: asianFoodImage },
]