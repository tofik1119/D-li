import styles from"./TabBar.module.scss"
import TabBarItem from "@/components/TabBar/TabBarItem.tsx";
import type {AppPage, TabBarPage} from "@/types/appPage.ts";

type TabBarProps = {
  pages: AppPage[];
}

const TabBar = ({ pages }: TabBarProps) => {

  const tabBarPages: TabBarPage[] = pages.filter((page) => page.showInTabBar)

  return (
    <ul className={styles.tabBar}>
      {tabBarPages.map((page) => {
        return <TabBarItem tabBarItem={page} key={page.id} />
      })}
    </ul>
  )
}

export default TabBar