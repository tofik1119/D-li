import type {Restaurant} from "@/types/restaurant.ts";
import deliveryIcon from "@/assets/icons/icon 24=delivery.svg";
import timeIcon from "@/assets/icons/icon 24=time.svg";
import ratingIcon from "@/assets/icons/icon 24=rating.svg";
import favouriteIcon from "@/assets/icons/icon 24=favourite stroke.svg";
import favouriteIconActive from "@/assets/icons/icon 24=favourite.svg"
import styles from "./RestaurantCard.module.scss"

type RestaurantCardProps = {
  restaurant: Restaurant;
  onToggleFavourite: (id: string) => void;
}

const RestaurantCard = ({restaurant, onToggleFavourite}: RestaurantCardProps) => {
  const {
    name,
    image,
    deliveryTimeMinutes,
    rating,
    deliveryPrice,
    brandColor,
    isFavourite,
    id,
  } = restaurant

  return (
    <li className={styles.restaurantCard}>
      <div
        className={styles.restaurantImageWrapper}
        style={{ backgroundColor: brandColor }}
      >
        <img
          className={styles.restaurantImage}
          src={image}
          alt={name}
          loading="lazy"
        />
      </div>
      <div className={styles.restaurantInfo}>
        <h5>{name}</h5>
        <ul className={styles.restaurantInfoList}>
          <li className={styles.restaurantInfoItem}>
            <img
              className={styles.restaurantInfoIcon}
              src={timeIcon}
              alt="delivery time"
            />
            <p className={`text--small text--medium ${styles.restaurantInfoValue}`}>{deliveryTimeMinutes} min</p>
          </li>
          <li className={styles.restaurantInfoItem}>
            <img
              className={styles.restaurantInfoIcon}
              src={ratingIcon}
              alt="rating"
            />
            <p className={`text--small text--medium ${styles.restaurantInfoValue}`}>{rating}</p>
          </li>
          <li className={styles.restaurantInfoItem}>
            <img
              className={styles.restaurantInfoIcon}
              src={deliveryIcon}
              alt={`${name}'s average costs is ${deliveryPrice}`}
            />
            <p className={`text--small text--medium ${styles.restaurantInfoValue}`}>{deliveryPrice} uah</p>
          </li>
        </ul>
        <button onClick={() => onToggleFavourite(id)} type="button" className={styles.restaurantFavouriteButton}>
          <img
            src={isFavourite ? favouriteIconActive : favouriteIcon}
            alt={!isFavourite ? "add to favourite" : "take away from favourite"}
          />
        </button>
      </div>
    </li>
  );
}

export default RestaurantCard