import { useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import BreadCrumb from "../components/commonComponent/BreadCrumb";
import Container from "../components/commonComponent/Container";
import { removeFromCart, setCartQuantity } from "../features/addtocart";
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingCart, FiX } from "react-icons/fi";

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
          {!items.length ? (
            <section className="rounded border border-gray_100 px-6 py-14 text-center">
              <FiShoppingCart className="mx-auto mb-4 text-gray_400" size={40} aria-hidden="true" />
              <p className="heading3 text-gray_800">Your cart is empty</p>
              <p className="mt-2 text-gray_600">Find something you’ll love in the shop.</p>
              <Link to="/shop" className="mt-5 inline-block rounded bg-primary_500 px-5 py-3 font-semibold text-white hover:bg-primary_600">Continue shopping</Link>
            </section>
          ) : (
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(300px,1fr)]">
              <section className="overflow-hidden rounded border border-gray_100">
                <h1 className="border-b border-gray_100 px-5 py-4 text-lg font-medium text-gray_900">Shopping Cart</h1>
                <div className="overflow-x-auto">
                  <div className="min-w-[760px]">
                    <div className="grid grid-cols-[minmax(0,1.6fr)_110px_170px_100px_60px] bg-gray_50 px-5 py-3 text-xs font-medium uppercase text-gray_700">
                      <span>Products</span><span>Price</span><span>Quantity</span><span>Subtotal</span><span aria-hidden="true" />
                    </div>
                    {items.map((item) => {
                      const unitPrice = item.price * (1 - (item.discountPercentage || 0) / 100);
                      const updateQuantity = (quantity) => {
                        if (quantity >= 1 && quantity <= (item.stock || Infinity)) {
                          dispatch(setCartQuantity({ id: item.id, quantity }));
                        }
                      };
                      return (
                        <article key={item.id} className="grid grid-cols-[minmax(0,1.6fr)_110px_170px_100px_60px] items-center border-t border-gray_100 px-5 py-4 text-sm">
                          <div className="flex min-w-0 items-center gap-3">
                            <Link to={`/product/${item.id}`} className="flex h-16 w-16 shrink-0 items-center justify-center">
                              <img src={item.thumbnail || item.images?.[0]} alt={item.title} className="h-full w-full object-contain" />
                            </Link>
                            <Link to={`/product/${item.id}`} className="line-clamp-2 text-gray_700 hover:text-primary_600">{item.title}</Link>
                          </div>
                          <span className="whitespace-nowrap text-gray_700">{money(unitPrice)}</span>
                          <div className="inline-flex w-fit items-center border border-gray_200">
                            <button type="button" aria-label={`Decrease ${item.title} quantity`} disabled={item.quantity <= 1} onClick={() => updateQuantity(item.quantity - 1)} className="p-3 text-gray_700 hover:text-primary_600 disabled:opacity-40"><FiMinus size={14} /></button>
                            <label className="sr-only" htmlFor={`quantity-${item.id}`}>Quantity for {item.title}</label>
                            <input
                              id={`quantity-${item.id}`}
                              type="number"
                              min="1"
                              max={item.stock || undefined}
                              value={item.quantity}
                              onChange={(event) => updateQuantity(Number(event.target.value))}
                              className="w-10 appearance-none border-0 p-0 text-center text-sm outline-none"
                            />
                            <button type="button" aria-label={`Increase ${item.title} quantity`} disabled={item.quantity >= (item.stock || Infinity)} onClick={() => updateQuantity(item.quantity + 1)} className="p-3 text-gray_700 hover:text-primary_600 disabled:opacity-40"><FiPlus size={14} /></button>
                          </div>
                          <span className="whitespace-nowrap font-medium text-gray_900">{money(unitPrice * item.quantity)}</span>
                          <button type="button" onClick={() => dispatch(removeFromCart(item.id))} aria-label={`Remove ${item.title} from cart`} className="justify-self-center text-gray_400 hover:text-danger_500"><FiX size={20} /></button>
                        </article>
                      );
                    })}
                  </div>
                </div>
                <div className="border-t border-gray_100 p-4">
                  <Link to="/shop" className="inline-flex items-center gap-2 border border-primary_500 px-4 py-3 text-xs font-bold uppercase text-primary_500 hover:bg-primary_50"><FiArrowLeft aria-hidden="true" /> Return to shop</Link>
                </div>
              </section>

              <aside className="space-y-4">
                <section className="rounded border border-gray_100">
                  <h2 className="border-b border-gray_100 px-5 py-4 text-lg font-medium text-gray_900">Cart Totals</h2>
                  <div className="space-y-4 p-5 text-sm">
                    <p className="flex justify-between gap-4"><span className="text-gray_600">Subtotal</span><span>{money(subtotal)}</span></p>
                    {couponApplied && <p className="flex justify-between gap-4 text-success_600"><span>Discount (WELCOME10)</span><span>-{money(discount)}</span></p>}
                    <p className="flex justify-between gap-4"><span className="text-gray_600">Shipping</span><span>{shipping ? money(shipping) : "Free"}</span></p>
                    <p className="flex justify-between gap-4 border-t border-gray_100 pt-4 text-base font-semibold"><span>Total</span><span>{money(total)}</span></p>
                    <Link to={couponApplied ? "/checkout?coupon=WELCOME10" : "/checkout"} className="flex items-center justify-center gap-3 rounded bg-primary_500 px-5 py-4 text-sm font-bold uppercase text-white hover:bg-primary_600">Proceed to checkout <span aria-hidden="true">→</span></Link>
                    <p className="text-xs leading-5 text-gray_500">Shipping and coupon amounts are frontend estimates and require backend verification.</p>
                  </div>
                </section>
                <section className="rounded border border-gray_100">
                  <h2 className="border-b border-gray_100 px-5 py-4 text-lg font-medium text-gray_900">Coupon Code</h2>
                  <form onSubmit={applyCoupon} className="p-5">
                    <label htmlFor="coupon" className="mb-2 block text-sm text-gray_600">Enter your coupon code</label>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <input id="coupon" value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Coupon code" className="min-w-0 flex-1 border border-gray_200 px-3 py-3" />
                      <button className="rounded bg-secondary_500 px-5 py-3 text-sm font-bold uppercase text-white hover:bg-secondary_600">Apply coupon</button>
                    </div>
                    {couponError && <p className="mt-2 text-sm text-danger_600" role="alert">{couponError}</p>}
                    {couponApplied && <p className="mt-2 text-sm text-success_600" role="status">10% discount applied.</p>}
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
