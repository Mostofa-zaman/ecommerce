
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import Slider from "react-slick";
import Container from "../../commonComponent/Container";
import { imagesProvider } from "../../../helpers/imgProvider";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Banner = () => {
  const heroRef = useRef(null);

  // Each banner has its own images
  const leftImages = [
    imagesProvider.BannerOne,
    imagesProvider.BannerOne,
    imagesProvider.BannerOne,
    imagesProvider.BannerOne,
  ];

  const topImages = [
    imagesProvider.BannerTwo,
    imagesProvider.BannerTwo,
    imagesProvider.BannerTwo,
    imagesProvider.BannerTwo,
  ];

  const bottomImages = [
    imagesProvider.BannerThree,
    imagesProvider.BannerThree,
    imagesProvider.BannerThree,
  ];

  const sliderSettings = {
    dots: true,
    arrows: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
    pauseOnFocus: true,
    adaptiveHeight: false,
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let disposed = false;
    let context;

    import("gsap")
      .then(({ gsap }) => {
        if (disposed || !heroRef.current) return;

        context = gsap.context(() => {
          gsap.from("[data-gsap-hero]", {
            autoAlpha: 0,
            y: 16,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "opacity,transform,visibility",
          });
        }, heroRef);
      })
      .catch((error) =>
        console.error("Unable to load hero animations.", error)
      );

    return () => {
      disposed = true;
      context?.revert();
    };
  }, []);

  return (
    <section ref={heroRef} className="py-5 sm:py-6">
      <Container className="px-4">
        <div className="grid gap-4 lg:grid-cols-[2.06fr_1fr]">

          {/* Left Large Slider */}
          <div data-gsap-hero className="banner-slider banner-slider-large">
            <Slider {...sliderSettings}>
              {leftImages.map((image, index) => (
                <div key={index}>
                  <Link
                    to="/shop"
                    aria-label="Shop Xbox consoles"
                    className="block overflow-hidden rounded-md"
                  >
                    <img
                      src={image}
                      alt={`Xbox banner ${index + 1}`}
                      className="banner-image banner-image-large"
                    />
                  </Link>
                </div>
              ))}
            </Slider>
          </div>

          {/* Right Side Sliders */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">

            {/* Top Slider */}
            <div data-gsap-hero className="banner-slider">
              <Slider {...sliderSettings}>
                {topImages.map((image, index) => (
                  <div key={index}>
                    <Link
                      to="/shop?category=smartphones"
                      aria-label="Shop smartphones"
                      className="block overflow-hidden rounded-md"
                    >
                      <img
                        src={image}
                        alt={`Smartphone banner ${index + 1}`}
                        className="banner-image banner-image-small"
                      />
                    </Link>
                  </div>
                ))}
              </Slider>
            </div>

            {/* Bottom Slider */}
            <div data-gsap-hero className="banner-slider">
              <Slider {...sliderSettings}>
                {bottomImages.map((image, index) => (
                  <div key={index}>
                    <Link
                      to="/shop?category=mobile-accessories"
                      aria-label="Shop mobile accessories"
                      className="block overflow-hidden rounded-md"
                    >
                      <img
                        src={image}
                        alt={`Mobile accessories banner ${index + 1}`}
                        className="banner-image banner-image-small"
                      />
                    </Link>
                  </div>
                ))}
              </Slider>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
};

export default Banner;
