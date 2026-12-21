import React from "react";
import Container from "../../commonComponent/Container";
import { imagesProvider } from "../../../helpers/imgProvider";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router";
//

const Header = () => {
  return (
    <section className="bg-gray_900 py-[18px]">
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-y-4">
          {/* logo */}
          <Link to="/" aria-label="Clicon home" className="flex justify-center sm:justify-start">
            <img
              src={imagesProvider.logo}
              alt="Clicon"
              className="w-[110px] sm:w-auto"
            />
          </Link>

          {/* middle offer */}
          <div className="flex items-center gap-x-2 sm:gap-x-4">
            <h3 className="lable3 text-gray_00 text-sm sm:text-base">Up to</h3>
            <span className="display4 text-warning_500 text-lg sm:text-2xl">
              59%
            </span>
            <h3 className="body_xl_600 text-gray_00 text-sm sm:text-base">
              OFF
            </h3>
          </div>

          {/* button */}
          <Link to="/shop" className="w-full rounded bg-warning_500 px-5 py-3 text-center text-gray_900 transition-colors hover:bg-warning_400 sm:w-auto">
            <span className="heading7 flex items-center justify-center gap-x-3 text-sm sm:text-base">
              Shop now <FaArrowRight />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default Header;
