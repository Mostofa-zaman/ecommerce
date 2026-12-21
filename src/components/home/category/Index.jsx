import Container from "../../commonComponent/Container";
import { useCategory } from "../../../hooks/useCategory";
import CategoryItem from "../../commonComponent/CategoryItem";
import "swiper/css";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ErrorPage from "../../commonComponent/error/Error";
import { useProduct } from "../../../hooks/useCategory";

const Category = () => {
  const { isPending, error, data, refetch } = useCategory();
  const { data: productData } = useProduct();
  const products = productData?.data?.products || [];
  if (isPending) {
    return (
      <div className="">
        <Container>
          <div className="">loading..</div>
        </Container>
      </div>
    );
  }
  if (error) return <ErrorPage message="We couldn’t load categories" onRefetch={refetch} />;
  return (
    <section data-aos="fade-up" className="py-10">
      <Container>
        <div className="pb-8">
          <h2 className=" heading1 justify-center flex">
            Shop with Categorys{" "}
          </h2>
        </div>
        <Swiper
          navigation={true}
          modules={[Navigation]}
          className="myswiper "
          slidesPerView={6}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 12 },
            640: { slidesPerView: 3, spaceBetween: 16 },
            1024: { slidesPerView: 5, spaceBetween: 20 },
            1280: { slidesPerView: 6, spaceBetween: 24 },
          }}
          spaceBetween={10}
          freeMode={true}
          pagination={{
            clickable: true,
          }}
        >
          {data?.data?.map((item) => {
            const category = typeof item === "string" ? item : item?.slug || item?.name;
            const product = products.find((entry) => entry.category === category);
            return (
              <SwiperSlide key={category}>
                <CategoryItem item={item} image={product?.thumbnail || product?.images?.[0]} />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </Container>
    </section>
  );
};

export default Category;
