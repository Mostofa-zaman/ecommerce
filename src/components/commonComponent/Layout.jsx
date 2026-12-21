
import TopNav from "../home/topNav/Index";
import MiddleNav from "../home/middleNav/Index";
import BottomNav from "../home/bottomNav/Index";
import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router";
import "aos/dist/aos.css";
import Footer from "../home/footer/Footer";
import Header from "../home/header/Index"
import { FiArrowUp } from "react-icons/fi";

let aosPromise;

const loadAos = () => {
  if (!aosPromise) {
    aosPromise = import("aos").then(({ default: AOS }) => {
      AOS.init({
        duration: 500,
        easing: "ease-out-cubic",
        offset: 48,
        once: true,
        disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
      return AOS;
    });
  }
  return aosPromise;
};

const Layout = () => {
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const [scrollState, setScrollState] = useState({ scrolled: false, showScrollTop: false });

  useEffect(() => {
    let disposed = false;
    let frame;

    loadAos()
      .then((AOS) => {
        if (disposed) return;
        frame = requestAnimationFrame(() => AOS.refreshHard());
      })
      .catch((error) => console.error("Unable to initialize section animations.", error));

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      const scrolled = scrollY > 8;
      const showScrollTop = scrollY > 400;

      setScrollState((current) =>
        current.scrolled === scrolled && current.showScrollTop === showScrollTop
          ? current
          : { scrolled, showScrollTop },
      );
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (previousPath.current === location.pathname) return;

    previousPath.current = location.pathname;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.scrollTo({ top: 0, behavior });
  }, [location.pathname]);

  const scrollToTop = () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.scrollTo({ top: 0, behavior });
  };

  return (
    <div>
      <Header />
      <TopNav />
      <div className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${scrollState.scrolled ? "shadow-md" : ""}`}>
        <MiddleNav />
        <BottomNav />
      </div>
      <Outlet />
      <Footer />
      {scrollState.showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-20 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-primary_500 text-white shadow-md transition-colors hover:bg-primary_600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary_600 sm:right-8"
        >
          <FiArrowUp aria-hidden="true" size={20} />
        </button>
      )}
    </div>
  );
};

export default Layout;
