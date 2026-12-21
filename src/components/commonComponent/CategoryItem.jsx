import { Link } from "react-router";

const CategoryItem = ({ item }) => {
  const category = typeof item === "string" ? item : item?.name || item?.slug || "Products";
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category)}`}
      className="flex h-36 flex-col items-center justify-center gap-3 rounded-xl border border-gray_100 bg-white px-4 text-center shadow-sm transition hover:-translate-y-1 hover:border-primary_300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary_500"
    >
      <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full bg-primary_50 text-2xl font-semibold uppercase text-primary_700">
        {category.charAt(0)}
      </span>
      <span className="line-clamp-2 text-sm font-medium capitalize text-gray_800">{category.replaceAll("-", " ")}</span>
    </Link>
  );
};

export default CategoryItem;
