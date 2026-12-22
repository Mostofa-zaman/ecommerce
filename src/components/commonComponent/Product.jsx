import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { addToCart } from "../../features/addtocart";
import { toggleWishlistItem } from "../../features/store";
import ProductSkeleton from "../Skeletion/ProductSkeleton";
import Star from "./Star";
import { FiCheck, FiRefreshCw, FiShoppingCart } from "react-icons/fi";
import { toggleCompareItem } from "../../features/store";

const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

const Product = ({ productInfo, isLoading, isError, gridClassName = "" }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlistStore.items);
  const compared = useSelector((state) => state.compareStore.items);
  const [addedIds, setAddedIds] = useState([]);
  const gridRef = useRef(null);
  const products = productInfo?.data?.products || productInfo?.products || [];
  const animationKey = products.map((product) => product.id).join(",");

  useEffect(() => {
    if (
      !animationKey ||
      isLoading ||
      isError ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    let disposed = false;
    let context;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed || !gridRef.current) return;

        gsap.registerPlugin(ScrollTrigger);
        context = gsap.context(() => {
          gsap.fromTo(
            ".clicon-product-card",
            { autoAlpha: 0, y: 14 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.045,
              ease: "power2.out",
              clearProps: "opacity,transform,visibility",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top 88%",
                once: true,
              },
            },
          );
        }, gridRef.current);
      })
      .catch((error) => console.error("Unable to load product animations.", error));

    return () => {
      disposed = true;
      context?.revert();
    };
  }, [animationKey, isError, isLoading]);

  if (isLoading) {
    return (
      <div className={`grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 ${gridClassName}`}>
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
    <div ref={gridRef} className={`grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4 ${gridClassName}`}>
      {products.map((product) => {
        const isWishlisted = wishlist.some((item) => item.id === product.id);
        const isCompared = compared.some((item) => item.id === product.id);
        const isAdded = addedIds.includes(product.id);
        const discountedPrice =
          product.price * (1 - (product.discountPercentage || 0) / 100);

        return (
          <article
            key={product.id}
            className="clicon-product-card group relative flex min-w-0 flex-col border border-gray_100 bg-white p-3 transition-shadow hover:shadow-md sm:p-4"
          >
            <div className="relative">
              <Link
                to={`/product/${product.id}`}
                aria-label={`View ${product.title}`}
                className="flex h-36 items-center justify-center overflow-hidden bg-white sm:h-44"
              >
                <img
                  src={product.thumbnail || product.images?.[0]}
                  alt={product.title}
                  loading="lazy"
                  className="h-full w-full object-contain p-2"
                />
              </Link>
              {product.discountPercentage > 0 && (
                <span className="absolute left-0 top-0 rounded-sm bg-danger_500 px-2 py-1 text-xs font-semibold text-white">
                  {Math.round(product.discountPercentage)}% OFF
                </span>
              )}
              <button
                type="button"
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={isWishlisted}
                onClick={() => dispatch(toggleWishlistItem(product))}
                className="absolute right-1 top-1 rounded-full bg-white p-2 text-lg text-gray_600 shadow-sm hover:text-danger_500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary_500"
              >
                {isWishlisted ? "♥" : "♡"}
              </button>
              <div className="pointer-events-auto absolute inset-x-0 bottom-2 flex justify-center gap-2 opacity-100 transition-opacity md:pointer-events-none md:opacity-0 md:group-hover:pointer-events-auto md:group-hover:opacity-100 md:group-focus-within:pointer-events-auto md:group-focus-within:opacity-100">
                <button
                  type="button"
                  aria-label={isCompared ? `Remove ${product.title} from compare` : `Add ${product.title} to compare`}
                  aria-pressed={isCompared}
                  onClick={() => dispatch(toggleCompareItem(product))}
                  className={`flex h-10 w-10 items-center justify-center rounded bg-white shadow-sm hover:text-primary_600 ${isCompared ? "text-primary_600" : "text-gray_700"}`}
                >
                  <FiRefreshCw aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={product.stock <= 0}
                  aria-label={isAdded ? `${product.title} added to cart` : `Add ${product.title} to cart`}
                  onClick={() => {
                    dispatch(addToCart(product));
                    setAddedIds((ids) => ids.includes(product.id) ? ids : [...ids, product.id]);
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded bg-primary_500 text-white hover:bg-primary_600 disabled:bg-gray_300"
                >
                  {isAdded ? <FiCheck aria-hidden="true" /> : <FiShoppingCart aria-hidden="true" />}
                </button>
              </div>
            </div>

            <div className="flex flex-1 flex-col pt-3">
              <div className="flex items-center gap-2">
                <Star rating={product.rating} />
                <span className="text-xs text-gray_500">{product.rating?.toFixed(1) || "New"}</span>
              </div>
              <Link
                to={`/product/${product.id}`}
                className="mt-2 line-clamp-2 min-h-10 text-sm text-gray_900 hover:text-primary_600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary_500"
              >
                {product.title}
              </Link>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
                <span className="font-semibold text-secondary_500">{formatPrice(discountedPrice)}</span>
                {product.discountPercentage > 0 && (
                  <del className="text-xs text-gray_500">{formatPrice(product.price)}</del>
                )}
              </div>
              <p className={`mt-1 text-[11px] ${product.stock > 0 ? "text-success_600" : "text-danger_600"}`}>
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default Product;
