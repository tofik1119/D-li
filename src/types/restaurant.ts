export interface Restaurant {
  id: string;
  name: string;
  image: string;
  brandColor: string;
  deliveryTimeMinutes: number;
  rating: number;
  deliveryPrice: number;
  isFavourite: boolean;
  categoryId: string;
}