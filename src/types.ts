export type MenuCategory = 'All' | 'Starters' | 'Main Course' | 'Breads' | 'Desserts' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  isVeg: boolean;
  image: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  hours: string;
}
