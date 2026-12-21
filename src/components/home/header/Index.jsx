import { useState } from "react";
import Container from "../../commonComponent/Container";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router";

const Header = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <section className="bg-gray_900 py-3 text-white sm:py-4">
      <Container>
        <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center justify-center gap-2 text-lg sm:justify-start">
            <span className="-rotate-3 bg-warning_400 px-2 py-1 text-sm font-bold text-gray_900">Black</span>
            <span>Friday</span>
          </div>

          <div className="flex items-center justify-center gap-x-2 sm:gap-x-3">
            <span className="text-sm">Up to</span>
            <span className="text-3xl font-semibold leading-none text-warning_500 sm:text-4xl">
              59%
            </span>
            <span className="text-sm">OFF</span>
          </div>

          <div className="flex items-center justify-center gap-3 sm:justify-end">
            <Link to="/shop" className="flex items-center gap-2 rounded bg-warning_500 px-5 py-3 text-sm font-bold uppercase text-gray_900 transition-colors hover:bg-warning_400">
              Shop now <FaArrowRight aria-hidden="true" />
            </Link>
            <button type="button" onClick={() => setVisible(false)} aria-label="Close sale banner" className="rounded bg-gray_800 px-3 py-2 text-lg leading-none text-gray_00 hover:bg-gray_700">
              ×
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Header;
