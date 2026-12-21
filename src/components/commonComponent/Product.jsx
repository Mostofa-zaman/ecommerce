import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { addToCart } from "../../features/addtocart";
import { toggleWishlistItem } from "../../features/store";
import ProductSkeleton from "../Skeletion/ProductSkeleton";
import Star from "./Star";

const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

const Product = ({ productInfo, isLoading, isError }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlistStore.items);
  const [addedIds, setAddedIds] = useState([]);
  const products = productInfo?.data?.products || productInfo?.products || [];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="rounded border border-danger_200 bg-danger_50 p-5 text-danger_700" role="alert">
        We couldn’t load products. Please try again.
      </p>
    );
  }

  if (!products.length) {
    return (
      <div className="rounded-lg border border-gray_100 bg-white px-6 py-12 text-center">
        <h2 className="heading3 text-gray_900">No products found</h2>
        <p className="mt-2 text-gray_600">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => {
        const isWishlisted = wishlist.some((item) => item.id === product.id);
        const isAdded = addedIds.includes(product.id);
        const discountedPrice =
          product.price * (1 - (product.discountPercentage || 0) / 100);

        return (
          <article
            key={product.id}
            className="group relative flex min-w-0 flex-col rounded-xl border border-gray_100 bg-white p-3 transition-shadow hover:shadow-lg sm:p-4"
          >
            <div className="relative">
              <Link
                to={`/product/${product.id}`}
                aria-label={`View ${product.title}`}
                className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-gray_50"
              >
                <img
                  src={product.thumbnail || product.images?.[0]}
                  alt={product.title}
                  loading="lazy"
                  className="h-full w-full object-contain p-2 transition-transform group-hover:scale-105"
                />
              </Link>
              {product.discountPercentage > 0 && (
                <span className="absolute left-2 top-2 rounded bg-danger_500 px-2 py-1 text-xs font-semibold text-white">
                  -{Math.round(product.discountPercentage)}%
                </span>
              )}
              <button
                type="button"
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={isWishlisted}
                onClick={() => dispatch(toggleWishlistItem(product))}
                className="absolute right-2 top-2 rounded-full bg-white p-2 text-lg shadow hover:text-danger_500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary_500"
              >
                {isWishlisted ? "♥" : "♡"}
              </button>
            </div>

            <div className="flex flex-1 flex-col pt-3">
              <div className="flex items-center gap-2">
                <Star rating={product.rating} />
                <span className="text-xs text-gray_500">{product.rating?.toFixed(1) || "New"}</span>
              </div>
              <Link
                to={`/product/${product.id}`}
                className="mt-2 line-clamp-2 min-h-10 text-sm text-gray_800 hover:text-primary_600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary_500"
              >
                {product.title}
              </Link>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
                <span className="font-semibold text-secondary_700">{formatPrice(discountedPrice)}</span>
                {product.discountPercentage > 0 && (
                  <del className="text-xs text-gray_500">{formatPrice(product.price)}</del>
                )}
              </div>
              <p className={`mt-1 text-xs ${product.stock > 0 ? "text-success_600" : "text-danger_600"}`}>
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </p>
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => {
                  dispatch(addToCart(product));
                  setAddedIds((ids) => ids.includes(product.id) ? ids : [...ids, product.id]);
                }}
                className="mt-3 w-full rounded bg-primary_500 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary_600 disabled:cursor-not-allowed disabled:bg-gray_300"
              >
                {product.stock <= 0 ? "Out of stock" : isAdded ? "Added to cart ✓" : "Add to cart"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default Product;
