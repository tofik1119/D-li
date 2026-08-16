type FilterValue = number
  | "fastest-delivery"
  | "cheapest-delivery"
  | "best-rating"
  | "closest"
  | "relevant" ;

export type SelectedFilter = {
  optionId: string;
  value: FilterValue;
};

export interface FilterOption {
  id: string;
  label: string;
  value: FilterValue;
}

export interface FilterGroup {
  id: string;
  title: string;
  options: FilterOption[];
}