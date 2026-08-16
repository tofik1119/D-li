import type { ReactNode } from "react";
import styles from "./SearchRow.module.scss"

type SearchRowProps = {
  children: ReactNode;
}

const SearchRow = ({ children }: SearchRowProps) => {
  return (
    <div className={styles.searchRow}>{children}</div>
  )
}

export default SearchRow