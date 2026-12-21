import { getAllProduct, getCategory, getProductbyCategory, getProductbyLimit, SingleProduct } from "../api/category";
import { useQuery } from "@tanstack/react-query";

const useCategory = () => {
   const { isPending, error, data, refetch } = useQuery({
    queryKey: ["Category"],
    queryFn: getCategory,
      
  })
  return { isPending, error, data, refetch }
}

const useProduct = () => {
   const { isPending, error, data, refetch } = useQuery({
    queryKey: ["products"],
    queryFn: getAllProduct,
      
  })
  return { isPending, error, data, refetch }
}
 
const useGetProductByCategory = (categoryName) => {
  const { isPending, error, data ,refetch } = useQuery({
    queryKey: ["categoryproduct", categoryName],
    queryFn: () => getProductbyCategory(categoryName),
    enabled: !!categoryName ,
  });

  return { isPending, error, data, refetch };
};
// best product using limit & skip
const useGetProductByLimit = () => {
  const { isPending, error, data,refetch } = useQuery({
    queryKey: ["products", "featured"],
    queryFn:  getProductbyLimit,
    // enabled: !!skip  ,
  });

  return { isPending, error, data,refetch  };
};
const useGetSingleProduct = (id = 1) => {
  const { isPending, error, data,refetch } = useQuery({
    queryKey: ["product", id],
    queryFn: ()=> SingleProduct(id),
   
  });

  return { isPending, error, data,refetch  };
};
export {
  useCategory,
  useProduct,
  useGetProductByCategory,
  useGetProductByLimit,
  useGetSingleProduct,
}