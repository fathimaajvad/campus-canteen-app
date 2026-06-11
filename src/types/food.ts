export interface FoodItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
}