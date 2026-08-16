import type { ComponentType, SVGProps } from "react"

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export type AppPage = HiddenPage | TabBarPage

interface PageBase {
  id: string;
  name: string;
  path: string;
}

export interface TabBarPage extends PageBase {
  showInTabBar: true;
  icon: IconComponent;
}

export interface HiddenPage extends PageBase {
  showInTabBar: false;
  icon?: IconComponent;
}