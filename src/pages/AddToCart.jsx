import { useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import BreadCrumb from "../components/commonComponent/BreadCrumb";
import Container from "../components/commonComponent/Container";
import { removeFromCart, setCartQuantity } from "../features/addtocart";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cartStore.items);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");

  const subtotal = items.reduce(
    (sum, item) =>
      sum +
      item.price *
        (1 - (item.discountPercentage || 0) / 100) *
        item.quantity,
    0,
  );
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal - discount >= 100 || !items.length ? 0 : 9.99;
  const total = subtotal - discount + shipping;
  const money = (value) => `$${value.toFixed(2)}`;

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

  return (
    <>
      <BreadCrumb />
      <Container className="px-4">
        <main className="py-10">
          <h1 className="heading2 mb-6 text-gray_900">Your cart</h1>
          {!items.length ? (
            <section className="rounded-xl border border-gray_100 px-6 py-14 text-center">
              <p className="heading3 text-gray_800">Your cart is empty</p>
              <p className="mt-2 text-gray_600">Find something you’ll love in the shop.</p>
              <Link to="/shop" className="mt-5 inline-block rounded bg-primary_500 px-5 py-3 font-semibold text-white hover:bg-primary_600">Continue shopping</Link>
            </section>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[1.7fr_1fr]">
              <section className="space-y-4">
                {items.map((item) => {
                  const unitPrice = item.price * (1 - (item.discountPercentage || 0) / 100);
                  return (
                    <article key={item.id} className="grid grid-cols-[72px_1fr] items-center gap-4 rounded-lg border border-gray_100 p-4 sm:grid-cols-[96px_1fr_auto]">
                      <Link to={`/product/${item.id}`} className="flex aspect-square items-center justify-center rounded bg-gray_50">
                        <img src={item.thumbnail || item.images?.[0]} alt={item.title} className="h-full w-full object-contain p-1" />
                      </Link>
                      <div className="min-w-0">
                        <Link to={`/product/${item.id}`} className="font-medium text-gray_900 hover:text-primary_600">{item.title}</Link>
                        <p className="mt-1 text-sm text-gray_600">{money(unitPrice)} each</p>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <label className="text-sm text-gray_600" htmlFor={`quantity-${item.id}`}>Qty</label>
                          <input
                            id={`quantity-${item.id}`}
                            type="number"
                            min="1"
                            max={item.stock || undefined}
                            value={item.quantity}
                            onChange={(event) => {
                              const quantity = Number(event.target.value);
                              if (quantity > 0 && quantity <= (item.stock || Infinity)) {
                                dispatch(setCartQuantity({ id: item.id, quantity }));
                              }
                            }}
                            className="w-20 rounded border border-gray_200 p-2"
                          />
                          <button type="button" onClick={() => dispatch(removeFromCart(item.id))} className="text-sm text-danger_600 underline">Remove</button>
                        </div>
                      </div>
                      <p className="col-start-2 font-semibold text-gray_900 sm:col-start-auto">{money(unitPrice * item.quantity)}</p>
                    </article>
                  );
                })}
                <Link to="/shop" className="inline-block pt-2 text-sm text-primary_700 underline">Continue shopping</Link>
              </section>

              <aside className="rounded-lg bg-gray_50 p-5 sm:p-6">
                <h2 className="heading3 mb-5 text-gray_900">Order summary</h2>
                <div className="space-y-3 text-sm">
                  <p className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></p>
                  {couponApplied && <p className="flex justify-between text-success_600"><span>Coupon (10%)</span><span>-{money(discount)}</span></p>}
                  <p className="flex justify-between"><span>Shipping</span><span>{shipping ? money(shipping) : "Free"}</span></p>
                  <p className="flex justify-between border-t border-gray_200 pt-4 text-base font-semibold"><span>Total</span><span>{money(total)}</span></p>
                </div>

                <form onSubmit={applyCoupon} className="mt-6">
                  <label htmlFor="coupon" className="mb-2 block text-sm font-medium">Coupon code</label>
                  <div className="flex">
                    <input id="coupon" value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Enter code" className="min-w-0 flex-1 rounded-l border border-gray_200 px-3 py-2" />
                    <button className="rounded-r bg-secondary_700 px-4 font-medium text-white hover:bg-secondary_800">Apply</button>
                  </div>
                  {couponError && <p className="mt-2 text-sm text-danger_600" role="alert">{couponError}</p>}
                  {couponApplied && <p className="mt-2 text-sm text-success_600" role="status">10% discount applied.</p>}
                </form>

                <Link to={couponApplied ? "/checkout?coupon=WELCOME10" : "/checkout"} className="mt-6 block rounded bg-primary_500 px-5 py-3 text-center font-semibold text-white hover:bg-primary_600">Continue to checkout</Link>
                <p className="mt-3 text-xs text-gray_500">Shipping and coupon amounts are frontend estimates and require backend verification.</p>
              </aside>
            </div>
          )}
        </main>
      </Container>
    </>
  );
};

export default Cart;
