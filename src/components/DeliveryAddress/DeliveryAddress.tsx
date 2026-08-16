import locationIcon from "@/assets/icons/icon 24=location.svg"
import styles from "./DeliveryAddress.module.scss";

const DeliveryAddress = () => {
  return (
    <section className={styles.root}>
      <img
        src={locationIcon}
        alt=""
        width={20}
        height={20}
        loading="lazy"
        aria-hidden="true"
      />
      <h5>Slavna street, 12</h5>
    </section>
  );
}

export default DeliveryAddress