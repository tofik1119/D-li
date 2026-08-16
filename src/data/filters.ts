import type {FilterGroup} from "@/types/filter.ts";

export const filters: FilterGroup[] = [
  {
    id: "sort",
    title: "Sort By",
    options: [
      {id: "relevant", label: "Most relevant", value: "relevant" },
      {id: "closest", label: "Closest", value: "closest" },
      {id: "best-rating", label: "Best rating", value: "best-rating" },
      {id: "cheapest-delivery", label: "Cheapest delivery", value: "cheapest-delivery" },
      {id: "fastest-delivery", label: "Fastest delivery", value: "fastest-delivery" },
    ],
  },
  {
    id: "rating",
    title: "Rating",
    options: [
      {id: "best", label: "4.8 and more", value: 4.8 },
      {id: "middle", label: "4.4 and more", value: 4.4 },
      {id: "worst", label: "3.5 and more", value: 3.5 },
    ],
  },
  {
    id: "distance",
    title: "Distance",
    options: [
      {id: "best", label: "5 km or less", value: 5 },
      {id: "middle", label: "15 km or less", value: 15 },
      {id: "worst", label: "25 km or less", value: 25 },
    ],
  },
  {
    id: "deliveryTime",
    title: "Delivery Time",
    options: [
      {id: "best", label: "10 min or less", value: 10 },
      {id: "middle", label: "15 min or less", value: 15 },
      {id: "worst", label: "30 min or less", value: 30 },
    ],
  },
]
