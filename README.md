# Clicon storefront

A responsive React storefront built with Vite, Tailwind CSS, Redux Toolkit, React Router, and TanStack Query.

## Run locally

```sh
npm install
npm run dev
```

Production checks:

```sh
npm run lint
npm run build
```

The storefront reads catalog and category data from the public DummyJSON products API. Product browsing, search, category/brand/price/rating filters, sorting, pagination, product details, cart, and wishlist are available in the frontend. Cart and wishlist contents persist in this browser using local storage.

## Frontend-only areas

The checkout form validates and previews customer/shipping details, and the `WELCOME10` coupon applies a 10% frontend discount. Shipping prices are estimates. Checkout does not create an order or process payment.

Login, registration, password reset, account management, contact, newsletter, and order-tracking screens are presentation-only. They do not submit customer information or claim successful account, order, or payment actions. Production use requires an authentication service, order and payment integrations, confirmed shipping/tax/coupon rules, customer support/newsletter services, and a privacy policy that matches the deployed services.
