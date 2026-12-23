import Slider from "react-slick";
import { Link } from "react-router";
import { imagesProvider } from "../../../../helpers/imgProvider";

const LeftBannerSlider = () => {
  const images = [
    imagesProvider.BannerOne,
    imagesProvider.BannerOne,
    imagesProvider.BannerTwo,
    imagesProvider.BannerOne,
  ];

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
    adaptiveHeight: false, // alada height auto adjust howa bondho
  };

  return (
    <div className="banner-slider banner-slider-large left-banner-slider h-full">
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="h-full">
            <Link to="/shop" className="block h-full w-full">
              <img
                src={image}
                alt={`Xbox banner ${index + 1}`}
                className="banner-image banner-image-large left-banner-image"
              />
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default LeftBannerSlider;