import type {Restaurant} from "@/types/restaurant.ts";
import type {SelectedFilter} from "@/types/filter.ts";

export type AppContextValue = {
  restaurants: Restaurant[],
  selectedFilters: Record<string, SelectedFilter>,
  toggleFavourite: (id: string) => void,
  selectFilter: (groupId: string, optionId: string) => void,
}