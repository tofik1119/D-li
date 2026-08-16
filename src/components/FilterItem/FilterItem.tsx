import styles from "./FilterItem.module.scss"
import type {FilterOption} from "@/types/filter.ts";

type FilterItemProps = {
  filterOption : FilterOption;
  onSelectFilter: (optionId: string) => void;
}

const FilterItem = ({filterOption, onSelectFilter}: FilterItemProps) => {
  return (
    <li>
      <button onClick={() => onSelectFilter(filterOption.id)} className={styles.button} type="button">{filterOption.label}</button>
    </li>
  )
}

export default FilterItem