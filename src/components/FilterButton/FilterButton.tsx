import { NavLink } from "react-router"
import FilterIcon from "@/assets/icons/icon 24=filters.svg";
import styles from "./FilterButton.module.scss"

const FilterButton = () => {
  return (
    <NavLink
      to="/filter"
      className={styles.filterButton}
      aria-label="Open filters"
      title="Open filters"
    >
      <img
        className={styles.filterIcon}
        src={FilterIcon}
        alt=""
      />
    </NavLink>
  )
}

export default FilterButton