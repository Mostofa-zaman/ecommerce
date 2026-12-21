import { Link } from "react-router";

const CategoryItem = ({ item, image }) => {
  const category = typeof item === "string" ? item : item?.name || item?.slug || "Products";
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category)}`}
      className="flex h-48 flex-col items-center justify-between rounded border border-gray_100 bg-white px-4 py-3 text-center transition hover:border-primary_300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary_500"
    >
      <span className="flex min-h-32 w-full items-center justify-center">
        {image ? (
          <img src={image} alt="" loading="lazy" className="h-32 w-full object-contain" />
        ) : (
          <span aria-hidden="true" className="text-sm text-gray_500">Products</span>
        )}
      </span>
      <span className="line-clamp-2 text-sm font-medium capitalize text-gray_900">{category.replaceAll("-", " ")}</span>
    </Link>
  );
};

export default CategoryItem;
