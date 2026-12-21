import { useEffect, useRef } from "react";
import { Link } from "react-router";
import Container from "../../commonComponent/Container";
import { imagesProvider } from "../../../helpers/imgProvider";

const Banner = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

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
      .catch((error) => console.error("Unable to load hero animations.", error));

    return () => {
      disposed = true;
      context?.revert();
    };
  }, []);

  return (
    <section ref={heroRef} className="py-5 sm:py-6">
      <Container className="px-4">
        <div className="grid gap-4 lg:grid-cols-[2.06fr_1fr]">
          <Link data-gsap-hero to="/shop" aria-label="Shop Xbox consoles" className="block overflow-hidden rounded-md">
            <img src={imagesProvider.BannerOne} alt="The best place to play: Xbox consoles" className="h-full w-full object-cover" />
          </Link>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Link data-gsap-hero to="/shop?category=smartphones" aria-label="Shop Google Pixel phones" className="block overflow-hidden rounded-md">
              <img src={imagesProvider.BannerTwo} alt="Summer sales: Google Pixel 6 Pro, 29% off" className="h-full w-full object-cover" />
            </Link>
            <Link data-gsap-hero to="/shop?category=mobile-accessories" aria-label="Shop Xiaomi FlipBuds Pro" className="block overflow-hidden rounded-md">
              <img src={imagesProvider.BannerThree} alt="Xiaomi FlipBuds Pro, $299 USD" className="h-full w-full object-cover" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Banner;
