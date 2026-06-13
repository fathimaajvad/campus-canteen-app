import { useSearchParams } from "react-router-dom";
import { useState } from "react";

import MainLayout from "../layouts/MainLayout";

import Header from "../components/common/Header";
import SearchBar from "../components/common/SearchBar";

import MenuCategories from "../components/menu/MenuCategories";
import CategorySection from "../components/menu/CategorySection";

import { categories } from "../data/categories";
import { foodItems } from "../data/foodItems";

export default function MenuPage() {
  const [searchParams] =
    useSearchParams();

  const initialCategory =
    searchParams.get("category") ||
    "Meals";

  const [selectedCategory, setSelectedCategory] =
    useState(initialCategory);

  return (
    <MainLayout>
      <Header />

      <SearchBar />

      <MenuCategories
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <div className="mt-4">
        {categories.map((category) => {
          const foods =
            foodItems.filter(
              (food) =>
                food.category === category
            );

          return (
            <CategorySection
              key={category}
              title={category}
              foods={foods}
            />
          );
        })}
      </div>
    </MainLayout>
  );
}