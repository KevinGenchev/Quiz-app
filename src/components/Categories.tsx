import type { CategoriesProps } from "../types/types.js";

const Categories: React.FC<CategoriesProps> = ({
  categories,
  selectedCategory,
  changeCategory,
}) => {
  return (
    <div className="categories">
      <button
        className={`category-button ${
          selectedCategory === "All" ? "selected" : ""
        }`}
        onClick={() => changeCategory("All")}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          className={`category-button ${
            selectedCategory === category ? "selected" : ""
          }`}
          onClick={() => changeCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Categories;
