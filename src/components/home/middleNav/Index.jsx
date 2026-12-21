import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useSelector } from "react-redux";
import Container from "../../commonComponent/Container";
import { imagesProvider } from "../../../helpers/imgProvider";
import { icons } from "../../../helpers/iconProvider";

const MiddleNav = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const cartCount = useSelector((state) =>
    state.cartStore.items.reduce((count, item) => count + item.quantity, 0),
  );
  const wishlistCount = useSelector((state) => state.wishlistStore.items.length);
  const Search = icons.Search;
  const CartIcon = icons.FiShoppingCart;
  const WishlistIcon = icons.FaHeartbeat;
  const AccountIcon = icons.FiUsers;

  const submitSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
  };

  return (
    <section className="border-t border-gray_100 bg-secondary_700 py-4">
      <Container className="px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/" aria-label="Clicon home">
            <img src={imagesProvider.logoMiddle} alt="Clicon" className="w-32 lg:w-auto" />
          </Link>

          <form onSubmit={submitSearch} role="search" className="order-3 flex w-full max-w-xl lg:order-none lg:flex-1 lg:px-8">
            <label htmlFor="store-search" className="sr-only">Search products</label>
            <input id="store-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search for products..." className="min-w-0 flex-1 rounded-l bg-white px-4 py-3 text-gray_900 outline-none focus:ring-2 focus:ring-warning_500" />
            <button type="submit" className="flex items-center gap-2 rounded-r bg-warning_500 px-4 font-semibold text-gray_900 hover:bg-warning_400"><Search size={18} /><span className="hidden sm:inline">Search</span></button>
          </form>

          <nav aria-label="Account and shopping" className="flex items-center gap-4 sm:gap-5">
            <Link to="/wishlist" aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ""}`} className="relative text-white hover:text-warning_500">
              <WishlistIcon size={22} />
              {wishlistCount > 0 && <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-warning_500 px-1 text-xs font-bold text-gray_900">{wishlistCount}</span>}
            </Link>
            <Link to="/cart" aria-label={`Cart${cartCount ? `, ${cartCount} items` : ""}`} className="relative text-white hover:text-warning_500">
              <CartIcon size={22} />
              {cartCount > 0 && <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-warning_500 px-1 text-xs font-bold text-gray_900">{cartCount}</span>}
            </Link>
            <Link to="/account" aria-label="My account" className="text-white hover:text-warning_500"><AccountIcon size={22} /></Link>
          </nav>
        </div>
      </Container>
    </section>
  );
};

export default MiddleNav;
