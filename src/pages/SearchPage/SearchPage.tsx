import DeliveryAddress from "@/components/DeliveryAddress/DeliveryAddress.tsx";
import SearchRow from "@/components/SearchRow/SearchRow.tsx";
import SearchBar from "@/components/SearchBar/SearchBar.tsx";
import FilterButton from "@/components/FilterButton/FilterButton.tsx";
import {useState} from "react";
import RestaurantList from "@/components/RestaurantList/RestaurantList.tsx";
import useAppContext from "@/hooks/useAppContext.tsx";
import styles from "./SearchPage.module.scss"
import {BackButton} from "@/components/BackButton/BackButton.tsx";

const SearchPage = () => {
  const {
    restaurants,
    toggleFavourite,
  } = useAppContext()

  const [searchQuery, setSearchQuery] = useState("")

  const handleSearchQuery = (value: string) => {
    setSearchQuery(value)
  }

  const normalizedSearchQuery = searchQuery.toLowerCase().trim()

  const suggestedRestaurants = restaurants.filter((restaurant) => {
    return restaurant.name.toLowerCase().trim().includes(normalizedSearchQuery)
  })

  return (
    <main className={`container ${styles.page}`}>
      <div className={styles.topContent}>
        <DeliveryAddress />
        <SearchRow>
          <BackButton ButtonStyle={"back"} />
          <SearchBar value={searchQuery} onSearchChange={handleSearchQuery}/>
          <FilterButton />
        </SearchRow>
        <RestaurantList restaurants={suggestedRestaurants} title={`Search results (${suggestedRestaurants.length})`} onToggleFavourite={toggleFavourite}/>
      </div>

    </main>
  )
}

export default SearchPage