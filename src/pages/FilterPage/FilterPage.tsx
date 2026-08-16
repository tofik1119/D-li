import {filters as initialFilters} from "@/data/filters"
import FilterGroup from "@/components/FilterGroup/FilterGroup.tsx";
import styles from "./FilterPage.module.scss"
import {BackButton} from "@/components/BackButton/BackButton.tsx";

const FilterPage = () => {

  return (
    <main className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Filters</h3>
        <BackButton ButtonStyle={"cancel"} />
      </div>
      <ul className={styles.filterGroup}>
        {initialFilters.map((filterGroup) => {
          return <FilterGroup
            key={filterGroup.id}
            filterGroup={filterGroup}
          />
        })}
      </ul>
    </main>
  )
}

export default FilterPage