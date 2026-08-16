import type {Restaurant} from "@/types/restaurant.ts";
import styles from "./RestaurantList.module.scss"
import RestaurantCard from "@/components/RestaurantCard/RestaurantCard.tsx";

type RestaurantListProps = {
  restaurants: Restaurant[];
  onToggleFavourite: (id: string) => void;
  title: string
};

const RestaurantList = ({restaurants, onToggleFavourite, title}: RestaurantListProps) => {

  return (
    <div className={styles.root}>
      <h5>{title}</h5>
      <ul className={styles.restaurantsList}>
          {restaurants.map((restaurant) => {
            return <RestaurantCard onToggleFavourite={onToggleFavourite} key={restaurant.id} restaurant={restaurant} />
          })}
      </ul>
    </div>
  )
}

export default RestaurantList