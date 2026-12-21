import { useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { FiInfo, FiShoppingCart, FiX } from "react-icons/fi";
import BreadCrumb from "../components/commonComponent/BreadCrumb";
import Container from "../components/commonComponent/Container";
import { addToCart } from "../features/addtocart";
import {
  removeCompareItem,
  removeWishlistItem,
  toggleWishlistItem,
} from "../features/store";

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
          {items.length ? (
            <div className="overflow-x-auto rounded border border-gray_100">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <caption className="px-6 py-5 text-left text-lg font-medium text-gray_900">Wishlist</caption>
                <thead className="bg-gray_50 text-xs uppercase text-gray_700">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-medium">Products</th>
                    <th scope="col" className="px-5 py-3 font-medium">Price</th>
                    <th scope="col" className="px-5 py-3 font-medium">Stock status</th>
                    <th scope="col" className="px-5 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray_100">
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-6 py-5">
                        <div className="flex min-w-0 items-center gap-4">
                          <Link to={`/product/${item.id}`} className="flex h-16 w-16 shrink-0 items-center justify-center">
                            <img src={item.thumbnail || item.images?.[0]} alt="" className="h-full w-full object-contain" />
                          </Link>
                          <Link to={`/product/${item.id}`} className="max-w-lg text-sm text-gray_700 hover:text-primary_600">{item.title}</Link>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-5 text-sm text-gray_900">
                        {item.discountPercentage > 0 && <del className="mr-2 text-gray_400">{money(item.price)}</del>}
                        {money(itemPrice(item))}
                      </td>
                      <td className={`whitespace-nowrap px-5 py-5 text-sm font-medium ${item.stock > 0 ? "text-success_600" : "text-danger_500"}`}>
                        {item.stock > 0 ? "IN STOCK" : "OUT OF STOCK"}
                      </td>
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            disabled={item.stock <= 0}
                            onClick={() => {
                              dispatch(addToCart(item));
                              dispatch(removeWishlistItem(item.id));
                            }}
                            className="inline-flex items-center gap-2 whitespace-nowrap rounded bg-primary_500 px-4 py-3 text-xs font-bold uppercase text-white hover:bg-primary_600 disabled:cursor-not-allowed disabled:bg-gray_300"
                          >
                            Add to cart <FiShoppingCart aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => dispatch(removeWishlistItem(item.id))}
                            aria-label={`Remove ${item.title} from wishlist`}
                            className="rounded-full p-2 text-gray_400 hover:text-danger_500"
                          >
                            <FiX size={20} aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded border border-gray_100 p-10 text-center">
              <h1 className="heading3 text-gray_900">Wishlist</h1>
              <p className="text-gray_600">Your wishlist is empty.</p>
              <Link to="/shop" className="mt-4 inline-block rounded bg-primary_500 px-5 py-3 font-semibold text-white">Explore products</Link>
            </div>
          )}
        </section>
      </Container>
    </>
  );
};

export const ComparePage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.compareStore.items);

  const rows = [
    { label: "Customer feedback", value: (item) => `${item.rating?.toFixed(1) || "—"} / 5 (${item.reviews?.length || 0})` },
    { label: "Price", value: (item) => money(itemPrice(item)), className: "font-medium text-secondary_500" },
    { label: "Sold by", value: () => "Not specified" },
    { label: "Brand", value: (item) => item.brand || "Not specified" },
    { label: "Model", value: (item) => item.sku || "Not specified" },
    { label: "Stock status", value: (item) => item.stock > 0 ? "IN STOCK" : "OUT OF STOCK", className: "font-medium" },
    {
      label: "Size",
      value: (item) => item.dimensions
        ? `${item.dimensions.width} × ${item.dimensions.height} × ${item.dimensions.depth}`
        : "Not specified",
    },
    { label: "Weight", value: (item) => item.weight ?? "Not specified" },
  ];

  return (
    <>
      <BreadCrumb />
      <Container className="px-4">
        <section className="py-10">
          {items.length ? (
            <div className="overflow-x-auto rounded border border-gray_100">
              <table className="w-full min-w-[900px] table-fixed border-collapse text-left">
                <thead>
                  <tr>
                    <th scope="col" className="w-56 border-b border-gray_100 p-5">Compare products</th>
                    {items.map((item) => (
                      <th key={item.id} scope="col" className="border-b border-l border-gray_100 p-5 align-top font-normal">
                        <div className="flex justify-end">
                          <button type="button" aria-label={`Remove ${item.title} from comparison`} onClick={() => dispatch(removeCompareItem(item.id))} className="text-gray_400 hover:text-danger_500">
                            <FiX size={20} />
                          </button>
                        </div>
                        <Link to={`/product/${item.id}`} className="mx-auto flex h-36 items-center justify-center">
                          <img src={item.thumbnail || item.images?.[0]} alt="" className="h-full w-full object-contain" />
                        </Link>
                        <Link to={`/product/${item.id}`} className="mt-3 block min-h-12 text-sm text-gray_900 hover:text-primary_600">{item.title}</Link>
                        <div className="mt-3 flex gap-2">
                          <button type="button" disabled={item.stock <= 0} onClick={() => dispatch(addToCart(item))} className="flex-1 rounded bg-primary_500 px-2 py-3 text-xs font-bold uppercase text-white hover:bg-primary_600 disabled:bg-gray_300">Add to cart</button>
                          <button type="button" aria-label={`Add ${item.title} to wishlist`} onClick={() => dispatch(toggleWishlistItem(item))} className="rounded border border-gray_100 px-3 text-lg text-primary_500 hover:border-primary_500">♡</button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => (
                    <tr key={row.label} className={index % 2 === 0 ? "bg-gray_50" : "bg-white"}>
                      <th scope="row" className="p-4 text-sm font-normal text-gray_700">{row.label}</th>
                      {items.map((item) => (
                        <td key={item.id} className={`border-l border-gray_100 p-4 text-sm ${row.className || "text-gray_900"}`}>{row.value(item)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded border border-gray_100 p-10 text-center">
              <h1 className="heading3 text-gray_900">Compare products</h1>
              <p className="mt-2 text-gray_600">Add products from the shop or product details to compare their features.</p>
              <Link to="/shop" className="mt-5 inline-block rounded bg-primary_500 px-5 py-3 font-semibold text-white hover:bg-primary_600">Browse products</Link>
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
  const [separateBilling, setSeparateBilling] = useState(false);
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
          {!items.length ? (
            <div className="rounded border border-gray_100 p-8 text-center">
              <h1 className="heading2 text-gray_900">Checkout</h1>
              <p className="text-gray_700">Your cart is empty.</p>
              <Link to="/shop" className="mt-4 inline-block text-primary_600 underline">Continue shopping</Link>
            </div>
          ) : submitted ? (
            <div className="mx-auto max-w-2xl py-16 text-center" role="status">
              <span aria-hidden="true" className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-success_500 bg-success_50 text-3xl text-success_600">✓</span>
              <h1 className="heading2 mt-6 text-gray_900">Checkout details are ready</h1>
              <p className="mx-auto mt-3 max-w-xl text-gray_600">No order or payment was submitted. Connect an order and payment backend to complete checkout.</p>
              <Link to="/cart" className="mt-6 inline-block rounded border border-primary_500 px-5 py-3 font-semibold text-primary_500 hover:bg-primary_50">Return to cart</Link>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)]">
              <form onSubmit={handleSubmit} className="space-y-7">
                <fieldset className="grid gap-4 sm:grid-cols-2">
                  <legend className="mb-4 text-lg font-medium text-gray_900">Billing Information</legend>
                  <label className="text-sm text-gray_700">First name<input required autoComplete="given-name" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                  <label className="text-sm text-gray_700">Last name<input required autoComplete="family-name" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                  <label className="text-sm text-gray_700 sm:col-span-2">Address<input required autoComplete="street-address" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                  <label className="text-sm text-gray_700">Country<input required autoComplete="country-name" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                  <label className="text-sm text-gray_700">Region / State<input required autoComplete="address-level1" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                  <label className="text-sm text-gray_700">City<input required autoComplete="address-level2" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                  <label className="text-sm text-gray_700">Zip code<input required autoComplete="postal-code" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                  <label className="text-sm text-gray_700">Email<input required type="email" autoComplete="email" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                  <label className="text-sm text-gray_700">Phone number<input required type="tel" autoComplete="tel" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                </fieldset>

                <div className="border-t border-gray_100 pt-5">
                  <label className="flex items-center gap-2 text-sm text-gray_700">
                    <input type="checkbox" checked={separateBilling} onChange={(event) => setSeparateBilling(event.target.checked)} />
                    Use a different billing address
                  </label>
                  {separateBilling && (
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <label className="text-sm text-gray_700 sm:col-span-2">Billing street address<input required autoComplete="billing street-address" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                      <label className="text-sm text-gray_700">Billing city<input required autoComplete="billing address-level2" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                      <label className="text-sm text-gray_700">Billing postal code<input required autoComplete="billing postal-code" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
                    </div>
                  )}
                </div>

                <fieldset className="space-y-3 border-t border-gray_100 pt-5">
                  <legend className="mb-3 text-lg font-medium text-gray_900">Shipping method</legend>
                  <label className="flex items-center justify-between gap-3 border border-gray_200 p-4 text-sm"><span><input type="radio" name="shipping" value="standard" checked={shipping === "standard"} onChange={(event) => setShipping(event.target.value)} className="mr-2" />Standard delivery</span><span>{subtotal - couponDiscount >= 100 ? "Free" : "$9.99"}</span></label>
                  <label className="flex items-center justify-between gap-3 border border-gray_200 p-4 text-sm"><span><input type="radio" name="shipping" value="express" checked={shipping === "express"} onChange={(event) => setShipping(event.target.value)} className="mr-2" />Express delivery</span><span>$19.99</span></label>
                </fieldset>

                <fieldset className="space-y-3 border-t border-gray_100 pt-5">
                  <legend className="mb-3 text-lg font-medium text-gray_900">Payment Option</legend>
                  <label className="flex items-start gap-3 border border-gray_200 p-4 text-sm">
                    <input type="radio" name="payment" required value="cash" className="mt-1" />
                    <span><span className="block font-medium text-gray_900">Cash on delivery</span><span className="mt-1 block text-gray_500">Requires an order service to accept payment.</span></span>
                  </label>
                  <label className="flex items-start gap-3 border border-gray_200 p-4 text-sm">
                    <input type="radio" name="payment" value="card" className="mt-1" />
                    <span><span className="block font-medium text-gray_900">Card payment</span><span className="mt-1 block text-gray_500">Requires a payment provider integration.</span></span>
                  </label>
                  <p className="text-sm text-gray_500">This checkout preview does not collect card details or process payments.</p>
                </fieldset>

                <fieldset className="border-t border-gray_100 pt-5">
                  <legend className="mb-3 text-lg font-medium text-gray_900">Additional Information</legend>
                  <label className="block text-sm text-gray_700">Order notes (optional)<textarea rows="4" placeholder="Notes about your order, e.g. special notes for delivery" className="mt-2 w-full resize-y border border-gray_200 px-3 py-3" /></label>
                </fieldset>

                <button type="submit" className="w-full rounded bg-primary_500 px-5 py-4 font-bold uppercase text-white hover:bg-primary_600">Review checkout details</button>
              </form>

              <aside className="h-fit rounded border border-gray_100">
                <h2 className="border-b border-gray_100 px-5 py-4 text-lg font-medium text-gray_900">Order Summary</h2>
                <div className="p-5">
                  <ul className="space-y-4">
                    {items.map((item) => <li key={item.id} className="flex items-center justify-between gap-4 text-sm"><span className="flex min-w-0 items-center gap-3"><img src={item.thumbnail || item.images?.[0]} alt="" className="h-12 w-12 shrink-0 object-contain" /><span className="line-clamp-2 text-gray_700">{item.title} × {item.quantity}</span></span><span className="whitespace-nowrap text-gray_900">{money(itemPrice(item) * item.quantity)}</span></li>)}
                  </ul>
                  <div className="mt-5 space-y-3 border-t border-gray_100 pt-4 text-sm">
                    <p className="flex justify-between gap-4"><span className="text-gray_600">Subtotal</span><span>{money(subtotal)}</span></p>
                    {couponDiscount > 0 && <p className="flex justify-between gap-4 text-success_600"><span>Coupon (10%)</span><span>-{money(couponDiscount)}</span></p>}
                    <p className="flex justify-between gap-4"><span className="text-gray_600">Shipping</span><span>{shippingCost ? money(shippingCost) : "Free"}</span></p>
                    <p className="flex justify-between gap-4 border-t border-gray_100 pt-4 text-base font-semibold text-gray_900"><span>Total</span><span>{money(total)}</span></p>
                  </div>
                  <p className="mt-4 text-xs leading-5 text-gray_500">Order totals are a frontend preview; final pricing and availability require backend confirmation.</p>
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
        <form onSubmit={(event) => { event.preventDefault(); setMessage("Order tracking is not available until an order service is connected."); }} className="max-w-3xl space-y-5 py-12 sm:py-14">
          <h1 className="heading2 text-gray_900">Track Order</h1>
          <p className="max-w-3xl leading-6 text-gray_600">To track your order please enter your order ID in the input field below. This was provided on your receipt and in the confirmation email.</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm text-gray_900">Order ID<input required placeholder="ID..." className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
            <label className="block text-sm text-gray_900">Billing Email<input required type="email" placeholder="Email address" className="mt-2 w-full border border-gray_200 px-3 py-3" /></label>
          </div>
          <p className="flex items-center gap-2 text-sm text-gray_600"><FiInfo aria-hidden="true" />Order IDs are provided by the order service. This storefront does not yet have tracking data.</p>
          <button className="inline-flex items-center gap-3 rounded bg-primary_500 px-6 py-4 text-sm font-bold uppercase text-white hover:bg-primary_600">Track order <span aria-hidden="true">→</span></button>
          {message && <p role="status" className="text-gray_700">{message}</p>}
        </form>
      </Container>
    </>
  );
};
