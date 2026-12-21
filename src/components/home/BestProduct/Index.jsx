import React from "react";
import Container from "../../commonComponent/Container";
import { useGetProductByLimit } from "../../../hooks/useCategory";
import ErrorPage from "../../commonComponent/error/Error";
import { BestSellingProductContent } from "../../commonComponent/BestSellingProductContent";

const BestProduct = () => {
  const { isPending, error, data, refetch } = useGetProductByLimit();
  if (error) {
    return <ErrorPage message="We couldn’t load recommendations" onRefetch={refetch} />;
  }
  if (isPending) {
    return <div className="">loading...</div>;
  }

  const products = data?.data?.products || [];

  const bestproduct = [
    {
      id: 1,
      title: "FLASH SALE TODAY",
      products: [...products].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 3),
    },
    {
      id: 2,
      title: "BEST SELLERS",
      products: [...products].sort((a, b) => (b.reviews?.length || 0) - (a.reviews?.length || 0)).slice(3, 6),
    },
    {
      id: 3,
      title: "TOP RATED",
      products: [...products].sort((a, b) => b.rating - a.rating).slice(0, 3),
    },
    {
      id: 4,
      title: "NEW ARRIVAL",
      products: [...products].sort((a, b) => b.id - a.id).slice(0, 3),
    },
  ];
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {bestproduct?.map((item)=>( 
                <div key={item.id}>
                <BestSellingProductContent productlist={item.products}
            title={ item.title}
          />
                </div>
            ))}
            
        
        </div>
      </Container>
    </section>
  );
};

export default BestProduct;
