import type {Category} from "@/types/category.ts";
import styles from "./CategoryItem.module.scss"

type CategoryItemProps = {
  category: Category;
}

const CategoryItem = ({ category }: CategoryItemProps) => {
  const {
    name,
    image,
  } = category

  return (
    <li className={styles.root}>
      <div className={styles.imageWrapper}>
        <img
          className={styles.image}
          src={image}
          alt={name}
          loading="lazy"
        />
      </div>
      <p className={`text--small ${styles.label}`}>{name}</p>
    </li>
  );
}

export default CategoryItem