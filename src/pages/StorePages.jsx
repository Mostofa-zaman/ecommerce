import { useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import BreadCrumb from "../components/commonComponent/BreadCrumb";
import Container from "../components/commonComponent/Container";
import { addToCart } from "../features/addtocart";
import { removeWishlistItem } from "../features/store";

const money = (value) => `$${value.toFixed(2)}`;
const itemPrice = (item) =>
  item.price * (1 - (item.discountPercentage || 0) / 100);

export const WishlistPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.wishlistStore.items);

  return (
    <>
      <BreadCrumb />
      <Container className="px-4">
        <section className="py-10">
          <h1 className="heading2 mb-6 text-gray_900">Your wishlist</h1>
          {items.length ? (
            <div className="space-y-4">
              {items.map((item) => (
                <article key={item.id} className="flex flex-wrap items-center gap-4 rounded-lg border border-gray_100 p-4">
                  <img src={item.thumbnail || item.images?.[0]} alt="" className="h-20 w-20 rounded bg-gray_50 object-contain" />
                  <div className="min-w-40 flex-1">
                    <Link to={`/product/${item.id}`} className="font-medium text-gray_900 hover:text-primary_600">{item.title}</Link>
                    <p className="mt-1 text-secondary_700">{money(itemPrice(item))}</p>
                  </div>
                  <button
                    type="button"
                    disabled={item.stock <= 0}
                    onClick={() => {
                      dispatch(addToCart(item));
                      dispatch(removeWishlistItem(item.id));
                    }}
                    className="rounded bg-primary_500 px-3 py-2 text-sm font-semibold text-white disabled:bg-gray_300"
                  >
                    {item.stock > 0 ? "Move to cart" : "Out of stock"}
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(removeWishlistItem(item.id))}
                    className="rounded border border-gray_200 px-3 py-2 text-sm hover:border-danger_500 hover:text-danger_600"
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-gray_100 p-10 text-center">
              <p className="text-gray_600">Your wishlist is empty.</p>
              <Link to="/shop" className="mt-4 inline-block rounded bg-primary_500 px-5 py-3 font-semibold text-white">Explore products</Link>
            </div>
          )}
        </section>
      </Container>
    </>
  );
};
export const CheckoutPage = () => {
  const location = useLocation();
  const items = useSelector((state) => state.cartStore.items);
  const [submitted, setSubmitted] = useState(false);
  const [shipping, setShipping] = useState("standard");
  const subtotal = items.reduce((sum, item) => sum + itemPrice(item) * item.quantity, 0);
  const couponDiscount = new URLSearchParams(location.search).get("coupon") === "WELCOME10" ? subtotal * 0.1 : 0;
  const shippingCost = shipping === "express" ? 19.99 : subtotal - couponDiscount >= 100 ? 0 : 9.99;
  const total = subtotal - couponDiscount + shippingCost;

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <BreadCrumb />
      <Container className="px-4">
        <section className="py-10">
          <h1 className="heading2 mb-6 text-gray_900">Checkout</h1>
          {!items.length ? (
            <div className="rounded-lg border border-gray_100 p-8 text-center">
              <p className="text-gray_700">Your cart is empty.</p>
              <Link to="/shop" className="mt-4 inline-block text-primary_600 underline">Continue shopping</Link>
            </div>
          ) : submitted ? (
            <div className="rounded-lg border border-success_200 bg-success_50 p-6" role="status">
              <h2 className="heading3 text-gray_900">Checkout details are ready</h2>
              <p className="mt-2 text-gray_700">No order or payment was submitted. Connect an order and payment backend to complete checkout.</p>
              <Link to="/cart" className="mt-4 inline-block font-semibold text-primary_700 underline">Return to cart</Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
              <form onSubmit={handleSubmit} className="space-y-6 rounded-lg border border-gray_100 p-5 sm:p-7">
                <fieldset className="grid gap-4 sm:grid-cols-2">
                  <legend className="heading3 mb-4 text-gray_900">Contact & shipping address</legend>
                  <label className="text-sm text-gray_700">Full name<input required autoComplete="name" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
                  <label className="text-sm text-gray_700">Email<input required type="email" autoComplete="email" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
                  <label className="text-sm text-gray_700 sm:col-span-2">Street address<input required autoComplete="street-address" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
                  <label className="text-sm text-gray_700">City<input required autoComplete="address-level2" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
                  <label className="text-sm text-gray_700">Postal code<input required autoComplete="postal-code" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
                  <label className="text-sm text-gray_700 sm:col-span-2">Country<input required autoComplete="country-name" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
                </fieldset>
                <fieldset className="space-y-3">
                  <details className="rounded border border-gray_200 p-3">
                    <summary className="cursor-pointer font-medium text-gray_800">Use a different billing address</summary>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <label className="text-sm text-gray_700 sm:col-span-2">Billing street address<input autoComplete="billing street-address" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
                      <label className="text-sm text-gray_700">Billing city<input autoComplete="billing address-level2" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
                      <label className="text-sm text-gray_700">Billing postal code<input autoComplete="billing postal-code" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
                    </div>
                  </details>
                </fieldset>
                <fieldset className="space-y-3">
                  <legend className="mb-3 font-semibold text-gray_900">Shipping method</legend>
                  <label className="flex items-center justify-between gap-3 rounded border border-gray_200 p-3"><span><input type="radio" name="shipping" value="standard" checked={shipping === "standard"} onChange={(event) => setShipping(event.target.value)} className="mr-2" />Standard delivery</span><span>{subtotal - couponDiscount >= 100 ? "Free" : "$9.99"}</span></label>
                  <label className="flex items-center justify-between gap-3 rounded border border-gray_200 p-3"><span><input type="radio" name="shipping" value="express" checked={shipping === "express"} onChange={(event) => setShipping(event.target.value)} className="mr-2" />Express delivery</span><span>$19.99</span></label>
                </fieldset>
                <fieldset className="space-y-3">
                  <legend className="mb-3 font-semibold text-gray_900">Payment method</legend>
                  <label className="block rounded border border-gray_200 p-3"><input type="radio" name="payment" required value="cash" className="mr-2" />Cash on delivery (backend setup required)</label>
                  <label className="block rounded border border-gray_200 p-3"><input type="radio" name="payment" value="card" className="mr-2" />Card payment (provider integration required)</label>
                  <p className="text-sm text-gray_500">This demo does not collect card details or process payments.</p>
                </fieldset>
                <button type="submit" className="w-full rounded bg-primary_500 px-5 py-3 font-semibold text-white hover:bg-primary_600">Review checkout details</button>
              </form>

              <aside className="h-fit rounded-lg bg-gray_50 p-5">
                <h2 className="heading3 mb-4 text-gray_900">Order summary</h2>
                <ul className="space-y-3">
                  {items.map((item) => <li key={item.id} className="flex justify-between gap-4 text-sm"><span>{item.title} × {item.quantity}</span><span>{money(itemPrice(item) * item.quantity)}</span></li>)}
                </ul>
                <div className="mt-5 space-y-3 border-t border-gray_200 pt-4 text-sm">
                  <p className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></p>
                  {couponDiscount > 0 && <p className="flex justify-between text-success_600"><span>Coupon (10%)</span><span>-{money(couponDiscount)}</span></p>}
                  <p className="flex justify-between"><span>Shipping</span><span>{shippingCost ? money(shippingCost) : "Free"}</span></p>
                  <p className="flex justify-between font-semibold text-gray_900"><span>Total</span><span>{money(total)}</span></p>
                </div>
              </aside>
            </div>
          )}
        </section>
      </Container>
    </>
  );
};

export const AuthPage = ({ mode = "login" }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const titles = { login: "Sign in", register: "Create an account", forgot: "Reset your password" };

  return (
    <>
      <BreadCrumb />
      <Container className="px-4">
        <section className="mx-auto max-w-lg py-12">
          <form onSubmit={(event) => { event.preventDefault(); setMessage("Authentication is not connected. No account data was sent or changed."); }} className="space-y-5 rounded-xl border border-gray_100 p-6 shadow-sm sm:p-8">
            <h1 className="heading2 text-gray_900">{titles[mode]}</h1>
            {mode === "register" && <label className="block text-sm text-gray_700">Full name<input required autoComplete="name" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>}
            <label className="block text-sm text-gray_700">Email address<input required type="email" autoComplete="email" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
            {mode !== "forgot" && (
              <label className="block text-sm text-gray_700">Password
                <span className="mt-1 flex rounded border border-gray_200">
                  <input required minLength={8} type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} className="min-w-0 flex-1 rounded p-3 outline-none" />
                  <button type="button" onClick={() => setShowPassword((value) => !value)} className="px-3 text-primary_700" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button>
                </span>
              </label>
            )}
            {message && <p role="status" className="rounded bg-warning_50 p-3 text-sm text-gray_800">{message}</p>}
            <button type="submit" className="w-full rounded bg-primary_500 px-5 py-3 font-semibold text-white hover:bg-primary_600">{mode === "forgot" ? "Send reset request" : titles[mode]}</button>
            <div className="flex flex-wrap justify-between gap-3 text-sm text-primary_700">
              {mode !== "login" && <Link to="/login" className="underline">Sign in</Link>}
              {mode !== "register" && <Link to="/register" className="underline">Create account</Link>}
              {mode !== "forgot" && <Link to="/forgot-password" className="underline">Forgot password?</Link>}
            </div>
            <p className="text-xs text-gray_500">Authentication screens are presentation-only until an authentication service is integrated.</p>
          </form>
        </section>
      </Container>
    </>
  );
};

export const AccountPage = () => (
  <>
    <BreadCrumb />
    <Container className="px-4">
      <section className="py-10">
        <h1 className="heading2 mb-5 text-gray_900">My account</h1>
        <p className="mb-6 max-w-2xl text-gray_600">Profile, orders, and saved addresses become available after an account service is connected. Your cart and wishlist are saved locally on this device.</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/login" className="rounded bg-primary_500 px-5 py-3 font-semibold text-white">Sign in</Link>
          <Link to="/register" className="rounded border border-gray_200 px-5 py-3 font-semibold">Create account</Link>
          <Link to="/wishlist" className="rounded border border-gray_200 px-5 py-3 font-semibold">View wishlist</Link>
        </div>
      </section>
    </Container>
  </>
);

const infoContent = {
  about: ["About Clicon", "Clicon is a storefront for discovering products across everyday categories. Product information and prices are provided by the connected product catalog."],
  contact: ["Contact us", "For order support, connect a customer service system before publishing contact details. This storefront currently has no support inbox or backend contact form."],
  faq: ["Frequently asked questions", "How is my cart saved? Your cart and wishlist are stored in this browser on this device. Can I complete a purchase? Checkout details can be reviewed, but order placement and payment require a backend integration."],
  privacy: ["Privacy policy", "This frontend does not submit account or checkout form data to a server. Cart and wishlist data are saved locally in your browser. A production privacy policy must reflect the services and data processing enabled by your deployment."],
  terms: ["Terms and conditions", "Product availability, pricing, and order terms must be confirmed by the connected commerce service. No purchase is made through this frontend-only demo."],
  shipping: ["Shipping policy", "The checkout preview calculates standard delivery as free over $100 and $9.99 otherwise, or express delivery as $19.99. These are illustrative frontend rates and must be confirmed by a shipping backend before use."],
  returns: ["Returns and refunds", "Return eligibility, refund status, and timelines require order and payment service integration. No refund request can be submitted from this demo."],
};

export const InformationPage = () => {
  const { slug = "about" } = useParams();
  const [title, description] = infoContent[slug] || infoContent.about;

  return (
    <>
      <BreadCrumb />
      <Container className="px-4">
        <article className="mx-auto max-w-3xl py-12">
          <h1 className="heading2 mb-5 text-gray_900">{title}</h1>
          <p className="leading-7 text-gray_700">{description}</p>
          {slug === "contact" && <Link to="/shop" className="mt-6 inline-block text-primary_700 underline">Browse products</Link>}
        </article>
      </Container>
    </>
  );
};

export const TrackOrderPage = () => {
  const [message, setMessage] = useState("");
  return (
    <>
      <BreadCrumb />
      <Container className="px-4">
        <form onSubmit={(event) => { event.preventDefault(); setMessage("Order tracking is not available until an order service is connected."); }} className="mx-auto max-w-xl space-y-4 py-12">
          <h1 className="heading2 text-gray_900">Track your order</h1>
          <label className="block text-sm text-gray_700">Order number<input required className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
          <label className="block text-sm text-gray_700">Email address<input required type="email" className="mt-1 w-full rounded border border-gray_200 p-3" /></label>
          <button className="rounded bg-primary_500 px-5 py-3 font-semibold text-white">Check order status</button>
          {message && <p role="status" className="text-gray_700">{message}</p>}
        </form>
      </Container>
    </>
  );
};
