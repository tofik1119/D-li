import type {
  FilterGroup as FilterGroupType,
  FilterOption
} from "@/types/filter.ts";
import FilterItem from "@/components/FilterItem/FilterItem.tsx";
import styles from "./FilterGroup.module.scss"
import useAppContext from "@/hooks/useAppContext.tsx";

type FilterGroupProps = {
  filterGroup: FilterGroupType;
}

const FilterGroup = ({ filterGroup }: FilterGroupProps) => {
  const { selectFilter } = useAppContext()

  return (
    <li className={styles.filterGroup}>
      <h5>{filterGroup.title}</h5>
      <ul className={styles.filtersList}>
        {filterGroup.options.map((filter: FilterOption) => {
          return <FilterItem
            onSelectFilter={(optionId) =>
              selectFilter(filterGroup.id, optionId)
            }
            key={filter.id}
            filterOption={filter}
          />
        })}
      </ul>
    </li>
  )
}

export default FilterGroup