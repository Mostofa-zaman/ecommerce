import { useState } from "react";
import { Link, useNavigate } from "react-router";
import Container from "../../commonComponent/Container";

const BottomNav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { to: "/shop", label: "Shop" },
    { to: "/track-order", label: "Track order" },
    { to: "/info/contact", label: "Customer support" },
    { to: "/info/faq", label: "Help & FAQ" },
  ];

  return (
    <section className="border-b border-gray_200 bg-white">
      <Container className="px-4">
        <div className="flex min-h-14 items-center justify-between gap-4">
          <label className="sr-only" htmlFor="category-shortcut">Browse a category</label>
          <select
            id="category-shortcut"
            defaultValue=""
            onChange={(event) => {
              if (event.target.value) navigate(`/shop?category=${encodeURIComponent(event.target.value)}`);
            }}
            className="hidden max-w-52 rounded border border-gray_200 bg-gray_50 px-3 py-2 text-sm text-gray_800 sm:block"
          >
            <option value="">All categories</option>
            <option value="beauty">Beauty</option>
            <option value="fragrances">Fragrances</option>
            <option value="furniture">Furniture</option>
            <option value="groceries">Groceries</option>
            <option value="home-decoration">Home decoration</option>
            <option value="kitchen-accessories">Kitchen accessories</option>
            <option value="laptops">Laptops</option>
            <option value="mens-shirts">Men’s shirts</option>
            <option value="mens-shoes">Men’s shoes</option>
            <option value="mens-watches">Men’s watches</option>
            <option value="mobile-accessories">Mobile accessories</option>
            <option value="motorcycle">Motorcycle</option>
            <option value="skin-care">Skin care</option>
            <option value="smartphones">Smartphones</option>
            <option value="sports-accessories">Sports accessories</option>
            <option value="sunglasses">Sunglasses</option>
            <option value="tablets">Tablets</option>
            <option value="tops">Tops</option>
            <option value="vehicle">Vehicle</option>
            <option value="womens-bags">Women’s bags</option>
            <option value="womens-dresses">Women’s dresses</option>
            <option value="womens-jewellery">Women’s jewellery</option>
            <option value="womens-shoes">Women’s shoes</option>
            <option value="womens-watches">Women’s watches</option>
          </select>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 sm:flex">
            {links.map((link) => <Link key={link.to} to={link.to} className="text-sm text-gray_600 hover:text-primary_600">{link.label}</Link>)}
          </nav>

          <a href="tel:+12025550104" className="hidden items-center gap-2 text-sm text-gray_700 md:flex">☎ +1-202-555-0104</a>

          <button type="button" aria-expanded={menuOpen} aria-controls="mobile-main-menu" onClick={() => setMenuOpen((open) => !open)} className="ml-auto rounded border border-gray_200 px-3 py-2 text-sm font-medium text-gray_800 sm:hidden">
            {menuOpen ? "Close menu" : "Menu"}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-main-menu" aria-label="Mobile navigation" className="flex flex-col border-t border-gray_100 py-2 sm:hidden">
            {links.map((link) => <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className="rounded px-2 py-3 text-gray_700 hover:bg-gray_50">{link.label}</Link>)}
            <Link to="/shop" onClick={() => setMenuOpen(false)} className="rounded px-2 py-3 text-gray_700 hover:bg-gray_50">Browse categories</Link>
            <a href="tel:+12025550104" className="px-2 py-3 text-gray_700">☎ +1-202-555-0104</a>
          </nav>
        )}
      </Container>
    </section>
  );
};

export default BottomNav;
