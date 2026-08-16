import type {AppPage} from "@/types/appPage.ts";
import HomeIcon from "@/assets/icons/icon 24=home.svg?react";
import FavouriteIcon from "@/assets/icons/icon 24=favourite.svg?react";
import BasketIcon from "@/assets/icons/icon 24=basket.svg?react";
import ProfileIcon from "@/assets/icons/icon 24=profile.svg?react";


export const appPages: AppPage[] = [
  { id: "home", name: "Home", icon: HomeIcon, showInTabBar: true, path: "/" },
  { id: "favourite", name: "Favourite", icon: FavouriteIcon, showInTabBar: true, path: "/favourite" },
  { id: "basket", name: "Basket", icon: BasketIcon, showInTabBar: true, path: "/basket" },
  { id: "profile", name: "Profile", icon: ProfileIcon, showInTabBar: true, path: "/profile" },
  { id: "search", name: "Search", showInTabBar: false, path: "/search" },
  { id: "filter", name: "Filter", showInTabBar: false, path: "/filter" },
]
