import type {Restaurant} from "@/types/restaurant.ts";
import burgerKingImage from "@/assets/images/restaurants/burger king.png";
import mcDonaldsImage from "@/assets/images/restaurants/mc donalds.png";
import subwayImage from "@/assets/images/restaurants/subway.png";
import pizzeriaItaliaImage from "@/assets/images/restaurants/Pizzeria Italia dal 1987.png";
import pizzaTimeImage from "@/assets/images/restaurants/L'Antica Pizzeria da Michele.png";
import kaloImage from "@/assets/images/restaurants/50 Kalò.png";

export const restaurants: Restaurant[] = [
  {
    id: "burgerKing",
    name: "Burger King",
    image: burgerKingImage,
    brandColor: "#F4EBDC",
    deliveryTimeMinutes: 20,
    rating: 4.2,
    deliveryPrice: 40,
    isFavourite: true,
    categoryId: "fastFood",
  },
  {
    id: "subway",
    name: "SubWay",
    image: subwayImage,
    brandColor: "#008939",
    deliveryTimeMinutes: 20,
    rating: 4.5,
    deliveryPrice: 80,
    isFavourite: false,
    categoryId: "fastFood",
  },
  {
    id: "mcDonalds",
    name: "McDonald`s",
    image: mcDonaldsImage,
    brandColor: "#D52B1E",
    deliveryTimeMinutes: 30,
    rating: 4.8,
    deliveryPrice: 40,
    isFavourite: true,
    categoryId: "fastFood",
  },
  {
    id: "pizzeria-italia",
    name: "Pizzeria Italia Dal 1987",
    image: pizzeriaItaliaImage,
    brandColor: "#F4F1DD",
    deliveryTimeMinutes: 20,
    rating: 4.2,
    deliveryPrice: 40,
    isFavourite: false,
    categoryId: "pizza",
  },
  {
    id: "pizza-time",
    name: "L'Antica Pizzeria Da Michele",
    image: pizzaTimeImage,
    brandColor: "#EEE8D0",
    deliveryTimeMinutes: 20,
    rating: 4.2,
    deliveryPrice: 40,
    isFavourite: false,
    categoryId: "pizza",
  },
  {
    id: "50-kalo",
    name: "50 Kalò",
    image: kaloImage,
    brandColor: "#F0ECE8",
    deliveryTimeMinutes: 20,
    rating: 4.2,
    deliveryPrice: 40,
    isFavourite: false,
    categoryId: "pizza",
  },
];