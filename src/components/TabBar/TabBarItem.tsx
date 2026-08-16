import type {TabBarPage} from "@/types/appPage.ts";
import { NavLink } from "react-router";
import styles from"./TabBar.module.scss"

type TabBarItemProps = {
  tabBarItem: TabBarPage;
}

const TabBarItem = ({ tabBarItem }: TabBarItemProps ) => {
  const {
    name,
    icon: Icon,
    path,
  } = tabBarItem

  return (
      <li>
        <NavLink to={path} className={styles.tabBarLink}>
          <Icon className={styles.tabBarIcon} />
          <p className={`text--small text--medium ${styles.tabBarLabel}`}>{name}</p>
        </NavLink>
      </li>
  )
}

export default TabBarItem