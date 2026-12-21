import instance from "./axios";

/**
 * Get all categories
 */
const getCategory = async () => {
  const { data, status, statusText } = await instance.get(
    "/products/category-list"
  );
  return { data, status, statusText };
};


/**
 * Get all products
 */
const getAllProduct = async () => {
  const { data, status, statusText } = await instance.get("/products?limit=200");
  return { data, status, statusText };
};


/**
 * Get product by category
 */
const getProductbyCategory = async (categoryName = "furniture") => {
  const { data, status, statusText } = await instance.get(
    `/products/category/${encodeURIComponent(categoryName)}`
  );
  return { data, status, statusText };
};


/**
 * Get best products using limit & skip
 */
const getProductbyLimit = async () => {
  const { data, status, statusText } = await instance.get(
    `/products?limit=12&skip=0`
  );
  return { data, status, statusText };
};

// get single product
const SingleProduct = async (id) => {
  const { data, status, statusText } = await instance.get(`/products/${id}`);
  return { data, status, statusText };
};

export {
  getCategory,
  getAllProduct,
  getProductbyCategory,
  getProductbyLimit,
  SingleProduct,
};