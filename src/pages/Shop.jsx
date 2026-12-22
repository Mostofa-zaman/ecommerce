import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import BreadCrumb from "../components/commonComponent/BreadCrumb";
import Container from "../components/commonComponent/Container";
import ErrorPage from "../components/commonComponent/error/Error";
import Product from "../components/commonComponent/Product";
import CategoryItemList from "../components/shop/left/category/CategoryItemList";
import PopularBrand from "../components/shop/left/PopularBrand/PopularBrand";
import PopularTags from "../components/shop/left/PopularTag/PopularTags";
import PriceRange from "../components/shop/left/PriceRange/PriceRange";
import SearchTab from "../components/shop/right/SearchTab";
import { useCategory, useProduct } from "../hooks/useCategory";
import { imagesProvider } from "../helpers/imgProvider";

const PAGE_SIZE = 16;
const EMPTY_PRODUCTS = [];

const Shop = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const [category, setCategory] = useState(params.get("category") || "");
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [rating, setRating] = useState(0);
  const [brand, setBrand] = useState("");
  const [search, setSearch] = useState(params.get("search") || "");
  const [sort, setSort] = useState(params.get("sort") || "popular");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const {
    isPending: productsPending,
    error: productsError,
    data,
    refetch,
  } = useProduct();
  const { data: categoryData } = useCategory();

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    setCategory(query.get("category") || "");
    setSearch(query.get("search") || "");
    setSort(query.get("sort") || "popular");
    setPage(1);
  }, [location.search]);

  const products = data?.data?.products || EMPTY_PRODUCTS;
  const categories =
    categoryData?.data ||
    [...new Set(products.map((item) => item.category).filter(Boolean))].sort();
  const brands = [
    ...new Set(products.map((item) => item.brand).filter(Boolean)),
  ].sort();

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const filtered = products.filter((item) => {
      const matchesSearch =
        !normalizedSearch ||
        [item.title, item.description, item.brand, ...(item.tags || [])]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);
      return (
        (!category || item.category === category) &&
        item.price >= priceRange[0] &&
        item.price <= priceRange[1] &&
        (!rating || item.rating >= rating) &&
        (!brand || item.brand === brand) &&
        matchesSearch
      );
    });

    return filtered.sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "latest") {
        const dateA = Date.parse(a.meta?.createdAt || "");
        const dateB = Date.parse(b.meta?.createdAt || "");
        return dateB - dateA || b.id - a.id;
      }
      return (
        (b.rating || 0) - (a.rating || 0) ||
        (b.reviews?.length || 0) - (a.reviews?.length || 0)
      );
    });
  }, [products, category, priceRange, rating, brand, search, sort]);

  useEffect(
    () => setPage(1),
    [category, priceRange, rating, brand, search, sort],
  );

  if (productsError) {
    return (
      <>
        <BreadCrumb />
        <ErrorPage message="We couldn’t load the shop" onRefetch={refetch} />
      </>
    );
  }

  const pageCount = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const visibleProducts = filteredProducts.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );
  const clearFilters = () => {
    navigate("/shop", { replace: true });
    setCategory("");
    setPriceRange([0, 2000]);
    setRating(0);
    setBrand("");
    setSearch("");
  };
  const activeFilters = [
    category && {
      label: category.replaceAll("-", " "),
      clear: () => setCategory(""),
    },
    brand && { label: brand, clear: () => setBrand("") },
    rating > 0 && { label: `${rating} Star Rating`, clear: () => setRating(0) },
    (priceRange[0] > 0 || priceRange[1] < 2000) && {
      label: `$${priceRange[0]}–$${priceRange[1]}`,
      clear: () => setPriceRange([0, 2000]),
    },
    search.trim() && {
      label: `“${search.trim()}”`,
      clear: () => setSearch(""),
    },
  ].filter(Boolean);

  return (
    <>
      <BreadCrumb />
      <Container className="px-4">
        <main className="py-8">
          <h1 className="sr-only">Shop products</h1>
          <div className="grid gap-6 lg:grid-cols-[312px_minmax(0,1fr)]">
            <button
              type="button"
              aria-expanded={filtersOpen}
              onClick={() => setFiltersOpen((open) => !open)}
              className="rounded border border-gray_200 px-4 py-2 text-sm sm:hidden"
            >
              {filtersOpen ? "Hide filters" : "Show filters"}
            </button>
            <aside
              className={`clicon-shop-filters ${filtersOpen ? "block" : "hidden"} border border-gray_100 p-4 sm:block`}
            >
              <CategoryItemList
                cItem={categories}
                Caregoryfn={setCategory}
                selectedCategory={category}
              />
              <PriceRange
                priceRange={priceRange}
                setPriceRange={setPriceRange}
              />
              <fieldset className="mb-6">
                <legend className="mb-3 font-semibold text-gray_900">
                  Rating
                </legend>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((value) => (
                    <label
                      key={value}
                      className="flex items-center gap-2 text-sm text-gray_700"
                    >
                      <input
                        type="radio"
                        name="rating"
                        checked={rating === value}
                        onChange={() => setRating(value)}
                      />
                      {value} stars & up
                    </label>
                  ))}
                  <label className="flex items-center gap-2 text-sm text-gray_700">
                    <input
                      type="radio"
                      name="rating"
                      checked={!rating}
                      onChange={() => setRating(0)}
                    />
                    Any rating
                  </label>
                </div>
              </fieldset>
              <PopularBrand
                brands={brands}
                selectedBrand={brand}
                onSelect={setBrand}
              />
              <PopularTags onSelect={setSearch} />
              <Link
                to="/shop?search=Watch"
                aria-label="Shop featured watch promotion"
                className="mt-2 block overflow-hidden border border-primary_100"
              >
                <img
                  src={imagesProvider.shopleftimg}
                  alt="Featured watch promotion"
                  loading="lazy"
                  className="h-auto w-full"
                />
              </Link>
            </aside>

            <section
              aria-label="Product results"
              className="flex min-w-0 flex-col"
            >
              <SearchTab
                setSearch={setSearch}
                search={search}
                sort={sort}
                setSort={setSort}
              />
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 bg-gray_50 px-4 py-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-gray_600">Active Filters:</span>
                  {activeFilters.length ? (
                    activeFilters.map((filter) => (
                      <button
                        key={filter.label}
                        type="button"
                        onClick={filter.clear}
                        className="inline-flex items-center gap-2 border-b border-transparent px-1 text-gray_900 hover:border-primary_500"
                      >
                        {filter.label}
                        <span aria-hidden="true" className="text-gray_400">
                          ×
                        </span>
                      </button>
                    ))
                  ) : (
                    <span className="text-gray_500">None</span>
                  )}
                  {activeFilters.length > 0 && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="ml-1 text-primary_600 hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <p className="whitespace-nowrap text-gray_700">
                  <strong>{filteredProducts.length}</strong> results found.
                </p>
              </div>
              <Product
                productInfo={{ products: visibleProducts }}
                isLoading={productsPending}
                isError={productsError}
                gridClassName="flex-1 content-between"
              />
              {!productsPending && filteredProducts.length > 0 && (
                <nav
                  aria-label="Product pages"
                  className="mt-auto flex flex-wrap items-center justify-center gap-2 pt-7"
                >
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage((current) => current - 1)}
                    className="rounded border border-gray_200 px-3 py-2 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  {Array.from(
                    { length: pageCount },
                    (_, index) => index + 1,
                  ).map((pageNumber) => (
                    <button
                      key={pageNumber}
                      type="button"
                      aria-current={pageNumber === page ? "page" : undefined}
                      onClick={() => setPage(pageNumber)}
                      className={`rounded border px-3 py-2 ${pageNumber === page ? "border-secondary_700 bg-secondary_700 text-white" : "border-gray_200"}`}
                    >
                      {pageNumber}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={page >= pageCount}
                    onClick={() => setPage((current) => current + 1)}
                    className="rounded border border-gray_200 px-3 py-2 disabled:opacity-40"
                  >
                    Next
                  </button>
                </nav>
              )}
            </section>
          </div>
        </main>
      </Container>
    </>
  );
};

export default Shop;
