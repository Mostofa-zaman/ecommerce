import { useEffect, useRef } from "react";
import Container from "../../commonComponent/Container";

import LeftBannerSlider from "./sliders/LeftBannerSlider";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import BottomBannerSlider from "./sliders/BottomBannerSlider";
import TopBannerSlider from "./sliders/TopBannerSlider";

const Index = () => {
  const heroRef = useRef(null);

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
        <div className="grid items-stretch gap-4 lg:grid-cols-[2.06fr_1fr]">
          {/* Left Slider */}
          <div data-gsap-hero className="min-w-0">
            <LeftBannerSlider />
          </div>

          {/* Right Sliders */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
            <div
              data-gsap-hero
              className="h-full min-h-[180px] overflow-hidden rounded-[6px] "
            >
              <TopBannerSlider/>
            </div>

            <div
              data-gsap-hero
              className="h-full min-h-[180px] overflow-hidden rounded-[6px] "
            >
              <BottomBannerSlider />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Index;