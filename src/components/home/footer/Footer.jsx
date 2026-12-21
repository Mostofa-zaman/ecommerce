import { Link } from "react-router";
import { icons } from "../../../helpers/iconProvider";
import { imagesProvider } from "../../../helpers/imgProvider";
import Container from "../../commonComponent/Container";

const Footer = () => {
  /* ===================== DATA ===================== */

  const topCategory = [
    { id: 1, name: "Smartphones", to: "/shop?category=smartphones" },
    { id: 2, name: "Laptops", to: "/shop?category=laptops" },
    { id: 3, name: "Furniture", to: "/shop?category=furniture" },
    { id: 4, name: "Beauty", to: "/shop?category=beauty" },
    { id: 5, name: "Groceries", to: "/shop?category=groceries" },
    { id: 6, name: "Watches", to: "/shop?category=womens-watches" },
    { id: 7, name: "Browse all products", to: "/shop", highlight: true },
  ];

  const quickLinks = [
    { id: 1, name: "Shop products", to: "/shop" },
    { id: 2, name: "Shopping cart", to: "/cart" },
    { id: 3, name: "Wishlist", to: "/wishlist" },
    { id: 4, name: "Compare", to: "/compare" },
    { id: 5, name: "Track order", to: "/track-order" },
    { id: 6, name: "Customer help", to: "/info/faq" },
    { id: 7, name: "About us", to: "/info/about" },
    { id: 8, name: "Contact us", to: "/info/contact" },
    { id: 9, name: "Privacy policy", to: "/info/privacy" },
    { id: 10, name: "Terms & conditions", to: "/info/terms" },
    { id: 11, name: "Shipping policy", to: "/info/shipping" },
    { id: 12, name: "Returns & refunds", to: "/info/returns" },
  ];

  const popularTags = [
    "Game",
    "iPhone",
    "TV",
    "Asus Laptops",
    "SSD",
    "Graphics Card",
    "Power Bank",
    "Smart TV",
    "Speaker",
    "Tablet",
    "Microwave",
    "Samsung",
  ];

  /* ===================== COMPONENT ===================== */

  return (
    <footer className="bg-gray_900 text-white">
      {/* ===================== TOP SECTION ===================== */}
      <div className="py-12 md:py-[72px]">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-8">

            {/* Logo & Contact */}
            <div className="lg:col-span-2 space-y-4">
              <img
                src={imagesProvider.footerlogo}
                alt="Clicon"
                className="w-[160px] md:w-[177px]"
              />

              <div className="space-y-3">
                <div>
                  <p className="text-gray_500 text-sm">Customer Supports:</p>
                  <p className="text-white font-medium">(629) 555-0129</p>
                </div>

                <p className="text-gray_300 text-sm max-w-[240px]">
                  4517 Washington Ave. Manchester, Kentucky 39495
                </p>

                <p className="text-white text-sm">info@kinbo.com</p>
              </div>
            </div>

            {/* Top Category */}
            <FooterList
              title="Top Category"
              items={topCategory}
              showArrow
            />

            {/* Quick Links */}
            <FooterList
              title="Quick Links"
              items={quickLinks}
            />

            {/* Download App */}
            <div>
              <h2 className="font-semibold mb-4">Download App</h2>

              <div className="flex flex-col gap-3">
                <img
                  src={imagesProvider.footerone}
                  alt="App store"
                  className="w-[140px]"
                />
                <img
                  src={imagesProvider.footertwo}
                  alt="Google play"
                  className="w-[140px]"
                />
              </div>
            </div>

            {/* Popular Tags */}
            <div className="lg:col-span-2">
              <h2 className="font-semibold mb-4">Popular Tag</h2>

              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag, index) => (
                  <Link
                    key={index}
                    to={`/shop?search=${encodeURIComponent(tag)}`}
                    className="text-sm border border-gray_700 hover:bg-gray_800 hover:border-white transition px-3 py-[6px] rounded"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </Container>
      </div>

      {/* ===================== COPYRIGHT ===================== */}
      <div className="border-t border-gray_700 py-5 text-center">
        <p className="text-gray_400 text-sm">
          Clicon storefront © 2026
        </p>
      </div>
    </footer>
  );
};


/* ===================== REUSABLE LIST COMPONENT ===================== */

const FooterList = ({ title, items, showArrow }) => {
  const Arrow = icons.BsArrowRight;
  return (
    <div>
      <h2 className="font-semibold mb-4">{title}</h2>

      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <Link to={item.to} className={`group flex items-center gap-2 text-sm transition-colors hover:text-white ${item.highlight ? "text-warning_500" : "text-gray_400"}`}>
              <span>{item.name}</span>
              {item.highlight && showArrow && <Arrow aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Footer;