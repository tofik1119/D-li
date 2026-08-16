import CategoryItem from "@/components/CategoryItem/CategoryItem.tsx";
import type {Category} from "@/types/category.ts";
import styles from "./CategoryList.module.scss"

type CategoryListProps = {
  categories: Category[];
}

const CategoryList = ({ categories }: CategoryListProps) => {

  return (
    <ul className={styles.root}>
      {categories.map((category) => {
        return <CategoryItem key={category.id} category={category} />
        }
      )}
    </ul>
  )
}

export default CategoryList