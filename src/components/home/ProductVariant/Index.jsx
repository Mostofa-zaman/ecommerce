import { useState } from "react";
import { Link } from "react-router";
import Container from "../../commonComponent/Container";
import Product from "../../commonComponent/Product";
import { useCategory, useProduct } from "../../../hooks/useCategory";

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
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary_600">Handpicked for you</p>
            <h2 className="heading2 mt-1 text-gray_900">Featured products</h2>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-primary_700 underline">Browse all products</Link>
        </div>
        <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
          <button type="button" onClick={() => setSelectedCategory("")} aria-pressed={!selectedCategory} className={`shrink-0 rounded-full px-4 py-2 text-sm ${!selectedCategory ? "bg-secondary_700 text-white" : "bg-gray_50 text-gray_700"}`}>Featured</button>
          {(categoryData?.data || []).slice(0, 8).map((category) => (
            <button key={category} type="button" onClick={() => setSelectedCategory(category)} aria-pressed={selectedCategory === category} className={`shrink-0 rounded-full px-4 py-2 text-sm capitalize ${selectedCategory === category ? "bg-secondary_700 text-white" : "bg-gray_50 text-gray_700"}`}>{category.replaceAll("-", " ")}</button>
          ))}
        </div>
        <Product productInfo={{ products: filteredProducts }} isLoading={isPending} isError={error} />
      </Container>
    </section>
  );
};

export default ProductVariant;
