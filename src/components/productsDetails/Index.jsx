import { useState } from "react";
import { Link, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import BreadCrumb from "../commonComponent/BreadCrumb";
import Container from "../commonComponent/Container";
import Product from "../commonComponent/Product";
import { addToCart } from "../../features/addtocart";
import { toggleCompareItem, toggleWishlistItem } from "../../features/store";
import { useGetProductByLimit, useGetSingleProduct } from "../../hooks/useCategory";
import { FiMinus, FiPlus, FiRefreshCw, FiShoppingCart } from "react-icons/fi";

const ProductsDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlistStore.items);
  const compared = useSelector((state) => state.compareStore.items);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState("");
  const [activeTab, setActiveTab] = useState("description");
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
  const isCompared = compared.some((item) => item.id === product.id);
  const relatedProducts = (catalog?.data?.products || []).filter(
    (item) => item.id !== product.id && item.category === product.category,
  ).slice(0, 4);

  return (
    <>
      <BreadCrumb />
      <main className="py-8 sm:py-10">
        <Container className="px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border border-gray_100">
                <img src={selectedImage} alt={product.title} className="h-full w-full object-contain p-5 sm:p-8" />
              </div>
              <div className="mt-4 flex gap-3 overflow-x-auto">
                {images.map((image, index) => (
                  <button key={image} type="button" onClick={() => setMainImage(image)} aria-label={`View product image ${index + 1}`} aria-pressed={selectedImage === image} className={`h-20 w-20 shrink-0 border p-1 ${selectedImage === image ? "border-primary_500" : "border-gray_200"}`}>
                    <img src={image} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-primary_500" aria-label={`${product.rating} out of 5 stars`}>{"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}</span>
                <span className="font-medium text-gray_900">{product.rating?.toFixed(1)} Star Rating</span>
                <span className="text-gray_500">({product.reviews?.length || 0} user feedback)</span>
              </div>
              <h1 className="mt-3 text-xl font-medium leading-7 text-gray_900">{product.title}</h1>

              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                <div><dt className="inline text-gray_500">SKU: </dt><dd className="inline font-medium text-gray_900">{product.sku || product.id}</dd></div>
                <div><dt className="inline text-gray_500">Availability: </dt><dd className={`inline font-medium ${product.stock > 0 ? "text-success_600" : "text-danger_600"}`}>{product.stock > 0 ? product.availabilityStatus || "In stock" : "Out of stock"}</dd></div>
                <div><dt className="inline text-gray_500">Brand: </dt><dd className="inline font-medium text-gray_900">{product.brand || "Not specified"}</dd></div>
                <div><dt className="inline text-gray_500">Category: </dt><dd className="inline font-medium capitalize text-gray_900">{product.category?.replaceAll("-", " ")}</dd></div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="text-2xl font-semibold text-secondary_500">${salePrice.toFixed(2)}</span>
                {product.discountPercentage > 0 && <><del className="text-gray_400">${product.price.toFixed(2)}</del><span className="bg-warning_400 px-2 py-1 text-sm font-medium text-gray_900">{Math.round(product.discountPercentage)}% OFF</span></>}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center border border-gray_200">
                  <button type="button" aria-label="Decrease quantity" disabled={!product.stock || quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="p-3 text-gray_700 hover:text-primary_600 disabled:opacity-40"><FiMinus /></button>
                  <label className="sr-only" htmlFor="product-quantity">Quantity</label>
                  <input id="product-quantity" type="number" min="1" max={product.stock || undefined} value={quantity} disabled={!product.stock} onChange={(event) => setQuantity(Math.min(product.stock, Math.max(1, Number(event.target.value) || 1)))} className="w-12 border-0 p-0 text-center text-sm outline-none" />
                  <button type="button" aria-label="Increase quantity" disabled={!product.stock || quantity >= product.stock} onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} className="p-3 text-gray_700 hover:text-primary_600 disabled:opacity-40"><FiPlus /></button>
                </div>
                <button type="button" disabled={!product.stock} onClick={() => { dispatch(addToCart({ ...product, quantity })); setNotice(`${quantity} ${product.title} added to your cart.`); }} className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-primary_500 px-5 py-4 font-bold uppercase text-white hover:bg-primary_600 disabled:cursor-not-allowed disabled:bg-gray_300"><FiShoppingCart aria-hidden="true" />Add to cart</button>
              </div>

              {notice && <p role="status" className="mt-3 text-sm text-success_700">{notice} <Link to="/cart" className="underline">View cart</Link></p>}

              <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-gray_100 pt-4 text-sm">
                <button type="button" aria-pressed={isWishlisted} onClick={() => { dispatch(toggleWishlistItem(product)); setNotice(isWishlisted ? "Removed from your wishlist." : "Added to your wishlist."); }} className="text-gray_700 hover:text-primary_600">{isWishlisted ? "♥ Remove from Wishlist" : "♡ Add to Wishlist"}</button>
                <button type="button" aria-pressed={isCompared} onClick={() => dispatch(toggleCompareItem(product))} className="inline-flex items-center gap-2 text-gray_700 hover:text-primary_600"><FiRefreshCw aria-hidden="true" />{isCompared ? "Remove from Compare" : "Add to Compare"}</button>
              </div>
              <div className="mt-5 border border-gray_100 p-4">
                <p className="text-sm font-medium text-gray_900">Product information</p>
                <p className="mt-2 text-sm text-gray_600">{product.shippingInformation || "Shipping details are shown at checkout."}</p>
              </div>
            </div>
          </div>

          <section className="mt-10 border border-gray_100">
            <div role="tablist" aria-label="Product information" className="flex overflow-x-auto border-b border-gray_100">
              {[
                ["description", "Description"],
                ["additional", "Additional Information"],
                ["specifications", "Specification"],
                ["reviews", "Review"],
              ].map(([value, label]) => (
                <button key={value} type="button" role="tab" aria-selected={activeTab === value} onClick={() => setActiveTab(value)} className={`shrink-0 border-b-2 px-5 py-4 text-sm uppercase ${activeTab === value ? "border-primary_500 text-gray_900" : "border-transparent text-gray_600 hover:text-gray_900"}`}>{label}</button>
              ))}
            </div>
            <div role="tabpanel" className="min-h-48 p-5 sm:p-8">
              {activeTab === "description" && <div><h2 className="mb-3 font-medium text-gray_900">Description</h2><p className="max-w-4xl leading-7 text-gray_600">{product.description}</p></div>}
              {activeTab === "additional" && <dl className="grid gap-4 text-sm sm:grid-cols-2"><div><dt className="text-gray_500">Brand</dt><dd className="mt-1 text-gray_900">{product.brand || "Not specified"}</dd></div><div><dt className="text-gray_500">Category</dt><dd className="mt-1 capitalize text-gray_900">{product.category?.replaceAll("-", " ")}</dd></div><div><dt className="text-gray_500">SKU</dt><dd className="mt-1 text-gray_900">{product.sku || product.id}</dd></div><div><dt className="text-gray_500">Availability</dt><dd className="mt-1 text-gray_900">{product.stock > 0 ? product.availabilityStatus || "In stock" : "Out of stock"}</dd></div></dl>}
              {activeTab === "specifications" && <dl className="grid gap-4 text-sm sm:grid-cols-2"><div><dt className="text-gray_500">Shipping</dt><dd className="mt-1 text-gray_900">{product.shippingInformation || "Not specified"}</dd></div><div><dt className="text-gray_500">Returns</dt><dd className="mt-1 text-gray_900">{product.returnPolicy || "Not specified"}</dd></div><div><dt className="text-gray_500">Warranty</dt><dd className="mt-1 text-gray_900">{product.warrantyInformation || "Not specified"}</dd></div><div><dt className="text-gray_500">Minimum order</dt><dd className="mt-1 text-gray_900">{product.minimumOrderQuantity || 1}</dd></div></dl>}
              {activeTab === "reviews" && (product.reviews?.length ? <div className="grid gap-4 md:grid-cols-2">{product.reviews.map((review, index) => <article key={`${review.reviewerEmail}-${index}`} className="border border-gray_100 p-4"><div className="flex items-center justify-between gap-3"><h3 className="font-medium text-gray_900">{review.reviewerName || "Customer"}</h3><span className="text-primary_500">{"★".repeat(Math.round(review.rating || 0))}</span></div><p className="mt-2 text-gray_700">{review.comment}</p><time className="mt-2 block text-xs text-gray_500">{review.date ? new Date(review.date).toLocaleDateString() : ""}</time></article>)}</div> : <p className="text-gray_600">No reviews yet.</p>)}
            </div>
          </section>

          {relatedProducts.length > 0 && <section className="mt-10"><h2 className="heading3 mb-5 text-gray_900">Related products</h2><Product productInfo={{ products: relatedProducts }} /></section>}
        </Container>
      </main>
    </>
  );
};

export default ProductsDetailsPage;
