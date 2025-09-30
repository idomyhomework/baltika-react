import React from "react";
import CategoryHeader from "./CategoryHeader";
import '../styles/headerCategory.css';
import { categories } from "./categories";

function CategorySlider(){
    return (
        <div className="category-block">
            {categories.map((category) => (
                <>
                  <CategoryHeader 
                      key={category.id}
                      categoryName={category.name}
                      categoryIcon={category.icon}
                  />
                </>
            ))}
        </div>
    );
}

export default CategorySlider;