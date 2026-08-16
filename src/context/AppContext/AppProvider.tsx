import { type ReactNode, useState} from "react";
import {restaurants as initialRestaurants} from "@/data/restaurants.ts";
import {filters as initialFilters} from "@/data/filters.ts";
import type { SelectedFilter } from "@/types/filter.ts";
import {AppContext} from "@/context/AppContext/AppContext.tsx";

type AppProviderProps = {
  children: ReactNode,
}

const AppProvider = ({children}: AppProviderProps) => {

  const [restaurants, setRestaurants] = useState(initialRestaurants);

  const toggleFavourite = (id: string) => {
    setRestaurants((currentRestaurants) => {
      return currentRestaurants.map((restaurant) => {
        if (restaurant.id !== id) {
          return restaurant
        }

        return {
          ...restaurant,
          isFavourite: !restaurant.isFavourite,
        };
      })
    })
  }

  const [selectedFilters, setSelectedFilters] = useState<Record<string, SelectedFilter>>({
    sort: {
      optionId: "relevant",
      value: "relevant",
    },
    rating: {
      optionId: "best",
      value: 4.8,
    },
  });

  const getSelectedOption = (groupId: string, optionId: string) => {
    const group = initialFilters.find(
      (group) => group.id === groupId
    );

    const option = group?.options.find(
      (option) => option.id === optionId
    );

    return option ?? null;
  }

  const selectFilter = (groupId: string, optionId: string) => {
    const option = getSelectedOption(groupId, optionId);

    if (!option) {
      return;
    }

    setSelectedFilters((currentFilters) => {
      return {
        ...currentFilters,
        [groupId]: {
          optionId: optionId,
          value: option.value,
        },
      };
    })
  }

  return (
    <AppContext.Provider value={{
      restaurants,
      selectedFilters,
      toggleFavourite,
      selectFilter
    }}>
      {children}
    </AppContext.Provider>
  )
}

export default AppProvider