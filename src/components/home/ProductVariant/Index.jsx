import { useState } from "react";
import { Link } from "react-router";
import Container from "../../commonComponent/Container";
import Product from "../../commonComponent/Product";
import { useCategory, useProduct } from "../../../hooks/useCategory";
import { imagesProvider } from "../../../helpers/imgProvider";

const ProductVariant = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const { data: categoryData } = useCategory();
  const { isPending, error, data } = useProduct();
  const products = data?.data?.products || [];
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products.slice(0, 8);

  return (
    <section className="py-10">
      <Container className="px-4">
        <div className="grid items-stretch gap-6 xl:grid-cols-[312px_minmax(0,1fr)]">
          <Link
            data-aos="fade-right"
            to="/shop?category=laptops"
            aria-label="Shop computer and accessories deals"
            className="order-2 block overflow-hidden rounded border border-primary_100 xl:order-1 xl:h-full"
          >
            <img
              src={imagesProvider.ProductVariant}
              alt="Computer and accessories, 32% discount promotion"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </Link>
          <div className="order-1 min-w-0 xl:order-2">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="heading3 text-gray_900">Featured Products</h2>
              <Link to="/shop" className="text-sm font-medium text-primary_500">
                Browse All Product <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="mb-4 flex gap-5 overflow-x-auto border-b border-gray_100 pb-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("")}
                aria-pressed={!selectedCategory}
                className={`shrink-0 border-b-2 pb-2 text-sm ${
                  !selectedCategory
                    ? "border-primary_500 font-semibold text-gray_900"
                    : "border-transparent text-gray_600"
                }`}
              >
                All Product
              </button>
              {(categoryData?.data || []).slice(0, 4).map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                  className={`shrink-0 border-b-2 pb-2 text-sm capitalize ${
                    selectedCategory === category
                      ? "border-primary_500 font-semibold text-gray_900"
                      : "border-transparent text-gray_600"
                  }`}
                >
                  {category.replaceAll("-", " ")}
                </button>
              ))}
            </div>
            <Product
              productInfo={{ products: filteredProducts }}
              isLoading={isPending}
              isError={error}
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProductVariant;