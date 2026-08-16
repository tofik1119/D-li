import DeliveryAddress from "@/components/DeliveryAddress/DeliveryAddress.tsx";
import CategoryList from "@/components/CategoryList/CategoryList.tsx";
import {categories} from "@/data/categories.ts";
import SearchRow from "@/components/SearchRow/SearchRow.tsx";
import FilterButton from "@/components/FilterButton/FilterButton.tsx";
import RestaurantList from "@/components/RestaurantList/RestaurantList.tsx";
import TabBar from "@/components/TabBar/TabBar.tsx";
import {appPages} from "@/data/appPages.ts";
import { NavLink } from "react-router"
import useAppContext from "@/hooks/useAppContext.tsx";
import styles from "./HomePage.module.scss"

const HomePage = () => {
  const {
    restaurants,
    toggleFavourite,
  } = useAppContext()

  return (
    <main className={`container ${styles.page}`}>
      <div className={styles.topContent}>
        <DeliveryAddress />
        <SearchRow>
          <NavLink to="/search" className={styles.searchBar}>
            <span className={styles.searchPlaceholder}>Search</span>
          </NavLink>

          <FilterButton />
        </SearchRow>
      </div>
      <CategoryList categories={categories} />
      <RestaurantList restaurants={restaurants} title={"Suggested restaurants"} onToggleFavourite={toggleFavourite} />
      <TabBar pages={appPages} />
    </main>
  );
}

export default HomePage