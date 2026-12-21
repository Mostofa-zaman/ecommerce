import { useState } from "react";
import { Link, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import BreadCrumb from "../commonComponent/BreadCrumb";
import Container from "../commonComponent/Container";
import Product from "../commonComponent/Product";
import { addToCart } from "../../features/addtocart";
import { toggleWishlistItem } from "../../features/store";
import { useGetProductByLimit, useGetSingleProduct } from "../../hooks/useCategory";

const ProductsDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlistStore.items);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState("");
  const { isPending, error, data, refetch } = useGetSingleProduct(id);
  const { data: catalog } = useGetProductByLimit();
  const product = data?.data;

  if (isPending) {
    return <div className="mx-auto max-w-7xl animate-pulse px-4 py-16"><div className="h-96 rounded bg-gray_100" /></div>;
  }
  if (error || !product) {
    return <div className="mx-auto max-w-3xl px-4 py-16 text-center" role="alert"><h1 className="heading3">Unable to load this product</h1><p className="mt-2 text-gray_600">Please return to the shop and try again.</p><button type="button" onClick={() => refetch()} className="mt-4 rounded border border-gray_200 px-4 py-2">Retry</button><Link to="/shop" className="ml-4 inline-block text-primary_700 underline">Browse products</Link></div>;
  }

  const images = product.images?.length ? product.images : [product.thumbnail];
  const selectedImage = images.includes(mainImage) ? mainImage : images[0];
  const salePrice = product.price * (1 - (product.discountPercentage || 0) / 100);
  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const relatedProducts = (catalog?.data?.products || []).filter(
    (item) => item.id !== product.id && item.category === product.category,
  ).slice(0, 4);

  return (
    <>
      <BreadCrumb />
      <section className="bg-gray_50 py-8 sm:py-12">
        <Container className="px-4">
          <div className="grid gap-8 rounded-xl bg-white p-4 sm:p-8 lg:grid-cols-2">
            <div>
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-gray_50">
                <img src={selectedImage} alt={product.title} className="h-full w-full object-contain p-4" />
              </div>
              <div className="mt-4 flex gap-3 overflow-x-auto">
                {images.map((image, index) => (
                  <button key={image} type="button" onClick={() => setMainImage(image)} aria-label={`View product image ${index + 1}`} aria-pressed={selectedImage === image} className={`h-16 w-16 shrink-0 rounded border p-1 ${selectedImage === image ? "border-primary_500" : "border-gray_200"}`}>
                    <img src={image} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            <div className="py-2">
              <p className="text-sm capitalize text-gray_500">{product.brand || "Clicon"} · {product.category}</p>
              <h1 className="heading2 mt-2 text-gray_900">{product.title}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                <span className="text-warning_600" aria-label={`${product.rating} out of 5 stars`}>{"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}</span>
                <span className="text-gray_600">{product.rating?.toFixed(1)} / 5</span>
                <span className="text-gray_500">({product.reviews?.length || 0} reviews)</span>
                <span className="text-gray_500">SKU: {product.sku || product.id}</span>
              </div>
              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-semibold text-secondary_700">${salePrice.toFixed(2)}</span>
                {product.discountPercentage > 0 && <><del className="text-gray_500">${product.price.toFixed(2)}</del><span className="rounded bg-success_50 px-2 py-1 text-sm text-success_700">Save {Math.round(product.discountPercentage)}%</span></>}
              </div>
              <p className={`mt-4 font-medium ${product.stock > 0 ? "text-success_600" : "text-danger_600"}`}>
                {product.stock > 0 ? `${product.availabilityStatus || "In stock"} · ${product.stock} available` : "Out of stock"}
              </p>
              <p className="mt-5 leading-7 text-gray_700">{product.description}</p>

              <div className="mt-6 flex flex-wrap items-end gap-3">
                <label className="text-sm font-medium text-gray_700">Quantity
                  <input type="number" min="1" max={product.stock} value={quantity} disabled={!product.stock} onChange={(event) => setQuantity(Math.min(product.stock, Math.max(1, Number(event.target.value) || 1)))} className="mt-1 block w-24 rounded border border-gray_200 p-3" />
                </label>
                <button type="button" disabled={!product.stock} onClick={() => { dispatch(addToCart({ ...product, quantity })); setNotice(`${quantity} ${product.title} added to your cart.`); }} className="rounded bg-primary_500 px-5 py-3 font-semibold text-white hover:bg-primary_600 disabled:cursor-not-allowed disabled:bg-gray_300">Add to cart</button>
                <button type="button" aria-pressed={isWishlisted} onClick={() => { dispatch(toggleWishlistItem(product)); setNotice(isWishlisted ? "Removed from your wishlist." : "Added to your wishlist."); }} className="rounded border border-gray_200 px-5 py-3 font-semibold text-gray_800 hover:border-primary_500">{isWishlisted ? "♥ Wishlisted" : "♡ Wishlist"}</button>
              </div>
              {notice && <p role="status" className="mt-3 text-sm text-success_700">{notice} <Link to="/cart" className="underline">View cart</Link></p>}

              <div className="mt-8 rounded-lg border border-gray_100 p-4">
                <h2 className="font-semibold text-gray_900">Product information</h2>
                <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div><dt className="text-gray_500">Shipping</dt><dd className="text-gray_800">{product.shippingInformation || "See checkout for shipping options"}</dd></div>
                  <div><dt className="text-gray_500">Returns</dt><dd className="text-gray_800">{product.returnPolicy || "See return policy"}</dd></div>
                  <div><dt className="text-gray_500">Warranty</dt><dd className="text-gray_800">{product.warrantyInformation || "Not specified"}</dd></div>
                  <div><dt className="text-gray_500">Minimum order</dt><dd className="text-gray_800">{product.minimumOrderQuantity || 1}</dd></div>
                </dl>
              </div>
            </div>
          </div>

          <section className="mt-10 rounded-xl bg-white p-5 sm:p-8">
            <h2 className="heading3 text-gray_900">Customer reviews</h2>
            {product.reviews?.length ? (
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {product.reviews.map((review, index) => (
                  <article key={`${review.reviewerEmail}-${index}`} className="rounded border border-gray_100 p-4">
                    <div className="flex items-center justify-between gap-3"><h3 className="font-semibold">{review.reviewerName || "Customer"}</h3><span className="text-warning_600">{"★".repeat(Math.round(review.rating || 0))}</span></div>
                    <p className="mt-2 text-gray_700">{review.comment}</p>
                    <time className="mt-2 block text-xs text-gray_500">{review.date ? new Date(review.date).toLocaleDateString() : ""}</time>
                  </article>
                ))}
              </div>
            ) : <p className="mt-3 text-gray_600">No reviews yet.</p>}
          </section>

          {relatedProducts.length > 0 && <section className="mt-10"><h2 className="heading3 mb-5 text-gray_900">Related products</h2><Product productInfo={{ products: relatedProducts }} /></section>}
        </Container>
      </section>
    </>
  );
};

export default ProductsDetailsPage;
