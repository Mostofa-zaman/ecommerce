import { useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import BreadCrumb from "../components/commonComponent/BreadCrumb";
import Container from "../components/commonComponent/Container";
import { removeFromCart, setCartQuantity } from "../features/addtocart";
// Apnar store.js-er exact path din (e.g. "../store/store" / "../store" / "../app/store")
import { toggleWishlistItem } from "../features/store";
import {
  FiArrowLeft,
  FiHeart,
  FiMinus,
  FiPlus,
  FiShoppingCart,
  FiTrash2,
  FiX,
} from "react-icons/fi";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cartStore?.items || []);
  const wishlistItems = useSelector((state) => state.wishlistStore?.items || []);

  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [wishlistNotice, setWishlistNotice] = useState("");

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) =>
      sum +
      item.price * (1 - (item.discountPercentage || 0) / 100) * item.quantity,
    0,
  );
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal - discount >= 100 || !items.length ? 0 : 9.99;
  const total = subtotal - discount + shipping;
  const money = (value) => `$${value.toFixed(2)}`;

  const isInWishlist = (id) => wishlistItems.some((w) => w.id === id);

  const notifyWishlist = (msg) => {
    setWishlistNotice(msg);
    window.clearTimeout(notifyWishlist._t);
    notifyWishlist._t = window.setTimeout(() => setWishlistNotice(""), 2400);
  };

  const applyCoupon = (event) => {
    event.preventDefault();
    if (coupon.trim().toUpperCase() === "WELCOME10") {
      setCouponApplied(true);
      setCouponError("");
    } else {
      setCouponApplied(false);
      setCouponError("That coupon code isn’t valid. Try WELCOME10.");
    }
  };

  const handleToggleWishlist = (item) => {
    const exists = isInWishlist(item.id);
    dispatch(toggleWishlistItem(item));
    notifyWishlist(
      exists
        ? `Removed "${item.title}" from wishlist.`
        : `Saved "${item.title}" to wishlist.`,
    );
  };

  const handleMoveToWishlist = (item) => {
    if (!isInWishlist(item.id)) {
      dispatch(toggleWishlistItem(item));
    }
    dispatch(removeFromCart(item.id));
    setPendingDeleteId(null);
    notifyWishlist(`Moved "${item.title}" to wishlist.`);
  };

  const handleDelete = (id) => {
    dispatch(removeFromCart(id));
    setPendingDeleteId(null);
  };

  return (
    <>
      <BreadCrumb />
      <Container className="px-4">
        <main className="py-10">
          {wishlistNotice && (
            <div
              role="status"
              className="mb-4 rounded border border-primary_200 bg-primary_50 px-4 py-2.5 text-sm font-medium text-primary_700"
            >
              {wishlistNotice}
            </div>
          )}

          {!items.length ? (
            <section className="rounded border border-gray_100 bg-white px-6 py-14 text-center">
              <FiShoppingCart
                className="mx-auto mb-4 text-gray_400"
                size={40}
                aria-hidden="true"
              />
              <p className="heading3 text-gray_800">Your cart is empty</p>
              <p className="mt-2 text-gray_600">
                Find something you’ll love in the shop.
              </p>
              <Link
                to="/shop"
                className="mt-5 inline-block rounded bg-primary_500 px-5 py-3 font-semibold text-white hover:bg-primary_600"
              >
                Continue shopping
              </Link>
            </section>
          ) : (
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.75fr)_minmax(310px,1fr)]">
              <section className="overflow-hidden rounded border border-gray_100 bg-white">
                <div className="flex items-center justify-between border-b border-gray_100 px-6 py-4">
                  <h1 className="text-lg font-medium text-gray_900">
                    Shopping Cart
                  </h1>
                  {wishlistItems.length > 0 && (
                    <Link
                      to="/wishlist"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary_600 hover:underline"
                    >
                      <FiHeart size={13} aria-hidden="true" />
                      Wishlist ({wishlistItems.length})
                    </Link>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <div className="min-w-[780px]">
                    <div className="grid grid-cols-[minmax(0,1.65fr)_145px_165px_150px_52px] bg-gray_50 px-6 py-3 text-xs font-medium uppercase tracking-wide text-gray_600">
                      <span>Products</span>
                      <span>Price</span>
                      <span>Quantity</span>
                      <span>Subtotal</span>
                      <span aria-hidden="true" />
                    </div>

                    {items.map((item) => {
                      const unitPrice =
                        item.price * (1 - (item.discountPercentage || 0) / 100);
                      const saved = isInWishlist(item.id);
                      const isConfirming = pendingDeleteId === item.id;

                      const updateQuantity = (quantity) => {
                        if (
                          quantity >= 1 &&
                          quantity <= (item.stock || Infinity)
                        ) {
                          dispatch(setCartQuantity({ id: item.id, quantity }));
                        }
                      };

                      return (
                        <article
                          key={item.id}
                          className="border-t border-gray_100 px-6 py-5 text-sm"
                        >
                          <div className="grid grid-cols-[minmax(0,1.65fr)_145px_165px_150px_52px] items-center gap-2">
                            <div className="flex min-w-0 items-center gap-4">
                              <Link
                                to={`/product/${item.id}`}
                                className="flex h-14 w-14 shrink-0 items-center justify-center"
                              >
                                <img
                                  src={item.thumbnail || item.images?.[0]}
                                  alt={item.title}
                                  className="h-full w-full object-contain"
                                />
                              </Link>
                              <Link
                                to={`/product/${item.id}`}
                                className="line-clamp-2 text-gray_800 hover:text-primary_600"
                              >
                                {item.title}
                              </Link>
                            </div>

                            {/* Price + Wishlist Heart button */}
                            <div className="flex items-center gap-2.5 whitespace-nowrap">
                              <span className="text-gray_700">
                                {money(unitPrice)}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleToggleWishlist(item)}
                                aria-label={
                                  saved
                                    ? `Remove ${item.title} from wishlist`
                                    : `Add ${item.title} to wishlist`
                                }
                                title={
                                  saved ? "Saved in wishlist" : "Save to wishlist"
                                }
                                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
                                  saved
                                    ? "border-danger_500 bg-danger_50 text-danger_500"
                                    : "border-gray_200 text-gray_400 hover:border-primary_500 hover:text-primary_500"
                                }`}
                              >
                                <FiHeart
                                  size={14}
                                  className={saved ? "fill-current" : ""}
                                />
                              </button>
                            </div>

                            {/* Quantity */}
                            <div className="inline-flex w-fit items-center rounded border border-gray_200">
                              <button
                                type="button"
                                aria-label={`Decrease ${item.title} quantity`}
                                disabled={item.quantity <= 1}
                                onClick={() => updateQuantity(item.quantity - 1)}
                                className="px-3 py-2 text-gray_600 hover:bg-gray_50 hover:text-primary_600 disabled:opacity-40"
                              >
                                <FiMinus size={13} />
                              </button>
                              <label
                                className="sr-only"
                                htmlFor={`quantity-${item.id}`}
                              >
                                Quantity for {item.title}
                              </label>
                              <input
                                id={`quantity-${item.id}`}
                                type="number"
                                min="1"
                                max={item.stock || undefined}
                                value={item.quantity}
                                onChange={(event) =>
                                  updateQuantity(Number(event.target.value))
                                }
                                className="w-10 appearance-none border-0 p-0 text-center text-sm font-medium text-gray_900 outline-none"
                              />
                              <button
                                type="button"
                                aria-label={`Increase ${item.title} quantity`}
                                disabled={
                                  item.quantity >= (item.stock || Infinity)
                                }
                                onClick={() => updateQuantity(item.quantity + 1)}
                                className="px-3 py-2 text-gray_600 hover:bg-gray_50 hover:text-primary_600 disabled:opacity-40"
                              >
                                <FiPlus size={13} />
                              </button>
                            </div>

                            {/* Subtotal + x2 / x3 multiplier */}
                            <div className="flex items-center gap-1.5 whitespace-nowrap">
                              <span className="font-medium text-gray_900">
                                {money(unitPrice * item.quantity)}
                              </span>
                              {item.quantity > 1 && (
                                <span className="rounded bg-gray_100 px-1.5 py-0.5 text-xs font-extrabold text-gray_900">
                                  ×{item.quantity}
                                </span>
                              )}
                            </div>

                            {/* Remove / Move to wishlist trigger */}
                            <button
                              type="button"
                              onClick={() =>
                                setPendingDeleteId(isConfirming ? null : item.id)
                              }
                              aria-label={`Remove ${item.title} from cart`}
                              className="justify-self-center text-gray_400 hover:text-danger_500"
                            >
                              <FiX size={18} />
                            </button>
                          </div>

                          {isConfirming && (
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded bg-gray_50 px-3.5 py-2.5 text-xs">
                              <span className="text-gray_700">
                                Remove <strong>{item.title}</strong>? Save it to
                                your wishlist?
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleMoveToWishlist(item)}
                                  className="inline-flex items-center gap-1 rounded border border-primary_500 bg-white px-2.5 py-1 font-medium text-primary_600 hover:bg-primary_50"
                                >
                                  <FiHeart size={13} aria-hidden="true" />
                                  Move to wishlist
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(item.id)}
                                  className="inline-flex items-center gap-1 rounded bg-danger_500 px-2.5 py-1 font-medium text-white hover:bg-danger_600"
                                >
                                  <FiTrash2 size={13} aria-hidden="true" />
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteId(null)}
                                  className="px-2 py-1 text-gray_500 hover:text-gray_800"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-gray_100 px-6 py-4">
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 rounded border border-primary_500 px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-primary_500 hover:bg-primary_50"
                  >
                    <FiArrowLeft aria-hidden="true" /> Return to shop
                  </Link>
                </div>
              </section>

              <aside className="space-y-4">
                <section className="rounded border border-gray_100 bg-white">
                  <h2 className="border-b border-gray_100 px-6 py-4 text-lg font-medium text-gray_900">
                    Cart Totals
                  </h2>
                  <div className="space-y-4 p-6 text-sm">
                    <p className="flex justify-between gap-4">
                      <span className="text-gray_600">
                        Subtotal ({totalItems}{" "}
                        {totalItems === 1 ? "item" : "items"})
                      </span>
                      <span className="font-medium text-gray_900">
                        {money(subtotal)}
                      </span>
                    </p>
                    {couponApplied && (
                      <p className="flex justify-between gap-4 text-success_600">
                        <span>Discount (WELCOME10)</span>
                        <span>-{money(discount)}</span>
                      </p>
                    )}
                    <p className="flex justify-between gap-4">
                      <span className="text-gray_600">Shipping</span>
                      <span className="font-medium text-gray_900">
                        {shipping ? money(shipping) : "Free"}
                      </span>
                    </p>
                    <p className="flex justify-between gap-4 border-t border-gray_100 pt-4 text-base font-semibold text-gray_900">
                      <span>Total</span>
                      <span>{money(total)}</span>
                    </p>
                    <Link
                      to={
                        couponApplied
                          ? "/checkout?coupon=WELCOME10"
                          : "/checkout"
                      }
                      className="flex items-center justify-center gap-3 rounded bg-primary_500 px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-primary_600"
                    >
                      Proceed to checkout <span aria-hidden="true">→</span>
                    </Link>
                    <p className="text-xs leading-5 text-gray_500">
                      Shipping and coupon amounts are frontend estimates and
                      require backend verification.
                    </p>
                  </div>
                </section>

                <section className="rounded border border-gray_100 bg-white">
                  <h2 className="border-b border-gray_100 px-6 py-4 text-lg font-medium text-gray_900">
                    Coupon Code
                  </h2>
                  <form onSubmit={applyCoupon} className="p-6">
                    <label
                      htmlFor="coupon"
                      className="mb-2 block text-sm text-gray_600"
                    >
                      Enter your coupon code
                    </label>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <input
                        id="coupon"
                        value={coupon}
                        onChange={(event) => setCoupon(event.target.value)}
                        placeholder="Coupon code"
                        className="min-w-0 flex-1 rounded border border-gray_200 px-3 py-2.5 text-sm outline-none focus:border-primary_500"
                      />
                      <button className="rounded bg-secondary_500 px-5 py-2.5 text-sm font-bold uppercase text-white hover:bg-secondary_600">
                        Apply coupon
                      </button>
                    </div>
                    {couponError && (
                      <p className="mt-2 text-sm text-danger_600" role="alert">
                        {couponError}
                      </p>
                    )}
                    {couponApplied && (
                      <p
                        className="mt-2 text-sm text-success_600"
                        role="status"
                      >
                        10% discount applied.
                      </p>
                    )}
                  </form>
                </section>
              </aside>
            </div>
          )}
        </main>
      </Container>
    </>
  );
};

export default Cart;