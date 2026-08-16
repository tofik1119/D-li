import styles from "./SearchBar.module.scss"

type SearchBarProps = {
  value: string;
  onSearchChange: (value: string) => void;
}

const SearchBar = ({value, onSearchChange}: SearchBarProps) => {

  return (
    <div className={styles.search}>
      <input
        autoFocus
        value={value}
        onChange={(event) => onSearchChange(event.target.value)}
        name="search"
        className={styles.searchInput}
        placeholder="Search"
        type="search"
      />
    </div>
  );
}

export default SearchBar