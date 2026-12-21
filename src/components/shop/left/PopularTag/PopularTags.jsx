import React, { useState } from "react";

const PopularTags = ({ onSelect = () => {} }) => {
  const [activeTag, setActiveTag] = useState(null); // no tag selected initially

  const popularTags = [
    { name: "Game" },
    { name: "iPhone" },
    { name: "TV" },
    { name: "Asus Laptops" },
    { name: "Macbook" },
    { name: "SSD" },
    { name: "Graphics Card" },
    { name: "Power Bank" },
    { name: "Smart TV" },
    { name: "Speaker" },
    { name: "Tablet" },
    { name: "Microwave" },
    { name: "Samsung" },
  ];

  return (
    <div className="pt-10 pb-6">
      <h2 className="pb-4 text-sm font-semibold uppercase text-gray_900">Popular tag</h2>

      <ul className="flex flex-wrap gap-3">
        {popularTags.map((tag) => {
          const isActive = activeTag === tag.name;

          return (
            <li key={tag.name}>
              <button
                onClick={() => {
                  setActiveTag(tag.name);
                  onSelect(tag.name);
                }}
                className={`px-4 py-2 rounded-sm border text-sm transition-all duration-200
                ${
                  isActive
                    ? "bg-primary_50 text-primary_600 border-primary_500"
                    : "bg-white text-gray_600 border-gray_200 hover:border-primary_500 hover:text-primary_600"
                }`}
              >
                {tag.name}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PopularTags; 