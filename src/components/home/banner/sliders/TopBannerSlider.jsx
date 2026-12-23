import { useRef } from "react";
import { Link } from "react-router";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination,  EffectCube } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cube";
import "swiper/css/pagination";


import { imagesProvider } from "../../../../helpers/imgProvider";

const TopBannerSlider = () => {
  const progressCircle = useRef(null);
  const progressContent = useRef(null);

  const images = [imagesProvider.BannerThree,imagesProvider.BannerTwo,imagesProvider.BannerThree];

  const onAutoplayTimeLeft = (swiper, time, progress) => {
    if (progressCircle.current && progressContent.current) {
      progressCircle.current.style.setProperty("--progress", 1 - progress);
      progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
    }
  };

  return (
    <div className="top-banner-slider cube-top-banner-slider h-full">
      <Swiper
        effect="cube"
        grabCursor={true}
        cubeEffect={{
          shadow: true,
          slideShadows: true,
          shadowOffset: 20,
          shadowScale: 0.94,
        }}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[EffectCube, Autoplay, Pagination]}
        onAutoplayTimeLeft={onAutoplayTimeLeft}
        className="topSwiper"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <Link
              to="/shop?category=mobile-accessories"
              className="block h-full w-full"
            >
              <img
                src={image}
                alt={`Mobile accessories banner ${index + 1}`}
                className="top-banner-image"
              />
            </Link>
          </SwiperSlide>
        ))}

        <div className="autoplay-progress" slot="container-end">
          <svg viewBox="0 0 48 48" ref={progressCircle}>
            <circle cx="24" cy="24" r="20"></circle>
          </svg>
          <span ref={progressContent}></span>
        </div>
      </Swiper>
    </div>
  );
};

export default TopBannerSlider;