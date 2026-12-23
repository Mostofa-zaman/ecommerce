import "./App.css";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Layout from "./components/commonComponent/Layout";
import Shop from "./pages/Shop";
import ProductsDetailsPge from "./components/productsDetails/Index";
import AddToCart from "./pages/AddToCart";
import Faq from "./pages/Faq";
import {
  AccountPage,
  AuthPage,
  ComparePage,
  CheckoutPage,
  InformationPage,
  TrackOrderPage,
  WishlistPage,
} from "./pages/StorePages";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="shop" element={<Shop />} />
              <Route path="product/:id" element={<ProductsDetailsPge/>} />
              <Route path="cart" element={<AddToCart/>} />
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="compare" element={<ComparePage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="login" element={<AuthPage />} />
              <Route path="register" element={<AuthPage mode="register" />} />
              <Route path="forgot-password" element={<AuthPage mode="forgot" />} />
              <Route path="account" element={<AccountPage />} />
              <Route path="track-order" element={<TrackOrderPage />} />
              <Route path="info/faq" element={<Faq />} />
              <Route path="info/:slug" element={<InformationPage />} />
              <Route path="*" element={<main className="mx-auto max-w-3xl px-4 py-20 text-center"><h1 className="heading2">Page not found</h1><p className="mt-3 text-gray_600">The page you’re looking for doesn’t exist.</p><a href="/" className="mt-5 inline-block text-primary_700 underline">Return home</a></main>} />
            </Route>
          </Routes>
        </BrowserRouter>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </>
  );
}

export default App;
