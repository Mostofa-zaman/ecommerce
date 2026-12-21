import { Link } from "react-router";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Container from "../../commonComponent/Container";
import { imagesProvider } from "../../../helpers/imgProvider";

const Banner = () => (
  <section className="py-5 sm:py-8">
    <Container className="px-4">
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="min-h-64 overflow-hidden rounded-xl sm:min-h-96">
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            className="h-full min-h-64 sm:min-h-96"
          >
            {[imagesProvider.BannerOne, imagesProvider.BannerTwo, imagesProvider.BannerThree].map((image, index) => (
              <SwiperSlide key={image}>
                <Link to="/shop" aria-label="Shop featured products" className="block h-full">
                  <img src={image} alt={`Featured store promotion ${index + 1}`} className="h-full min-h-64 w-full object-cover sm:min-h-96" />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
          <Link to="/shop?sort=popular" className="group relative min-h-40 overflow-hidden rounded-xl bg-gray_900 sm:min-h-48">
            <img src={imagesProvider.BannerTwo} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray_900/80 p-4 font-semibold text-white">Explore popular picks</span>
          </Link>
          <Link to="/shop?sort=latest" className="group relative min-h-40 overflow-hidden rounded-xl bg-gray_900 sm:min-h-48">
            <img src={imagesProvider.BannerThree} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray_900/80 p-4 font-semibold text-white">Discover something new</span>
          </Link>
        </div>
      </div>
    </Container>
  </section>
);

export default Banner;
