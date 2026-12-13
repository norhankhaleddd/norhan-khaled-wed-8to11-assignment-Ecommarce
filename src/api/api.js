// All API calls of the project are in this one file.
// Base URL of the Route e-commerce API
import axios from "axios";

export const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

const api = axios.create({ baseURL: BASE_URL });

// Add the user token to every request (the API reads it from a header called "token")
api.interceptors.request.use(function (config) {
  const token = localStorage.getItem("userToken");
  if (token) {
    config.headers.token = token;
  }
  return config;
});

// Get a readable error message from any failed request
export function getErrorMessage(error) {
  const data = error.response && error.response.data;
  if (data) {
    if (data.errors && data.errors.msg) return data.errors.msg;
    if (data.message) return data.message;
  }
  return error.message || "Something went wrong";
}

/* ---------------- Authentication ---------------- */
export function registerUser(data) {
  return api.post("/auth/signup", data);
}
export function loginUser(data) {
  return api.post("/auth/signin", data);
}
export function forgotPassword(email) {
  return api.post("/auth/forgotPasswords", { email: email });
}
export function verifyResetCode(resetCode) {
  return api.post("/auth/verifyResetCode", { resetCode: resetCode });
}
export function resetPassword(email, newPassword) {
  return api.put("/auth/resetPassword", { email: email, newPassword: newPassword });
}
export function changePassword(data) {
  return api.put("/users/changeMyPassword", data);
}
export function updateMe(data) {
  return api.put("/users/updateMe", data);
}

/* ---------------- Products ---------------- */
// The API sends products page by page, so we load all pages once and keep them
// in memory. After that, search / filter / sort are done in the browser.
let allProductsCache = null;

export async function getAllProducts() {
  if (allProductsCache) return allProductsCache;

  let page = 1;
  let totalPages = 1;
  let list = [];

  do {
    const res = await api.get("/products", { params: { page: page, limit: 40 } });
    list = list.concat(res.data.data);
    totalPages = (res.data.metadata && res.data.metadata.numberOfPages) || 1;
    page++;
  } while (page <= totalPages);

  allProductsCache = list;
  return list;
}

export function getProductById(id) {
  return api.get("/products/" + id);
}

/* ---------------- Reviews ---------------- */
export function getProductReviews(productId) {
  return api.get("/products/" + productId + "/reviews");
}
export function addProductReview(productId, data) {
  return api.post("/products/" + productId + "/reviews", data);
}

/* ---------------- Categories & Brands ---------------- */
export function getCategories() {
  return api.get("/categories");
}
export function getCategoryById(id) {
  return api.get("/categories/" + id);
}
export function getSubCategoriesOfCategory(id) {
  return api.get("/categories/" + id + "/subcategories");
}
export function getBrands() {
  return api.get("/brands");
}
export function getBrandById(id) {
  return api.get("/brands/" + id);
}

/* ---------------- Cart ---------------- */
export function getCart() {
  return api.get("/cart");
}
export function addProductToCart(productId) {
  return api.post("/cart", { productId: productId });
}
export function updateCartItemCount(productId, count) {
  return api.put("/cart/" + productId, { count: count });
}
export function removeCartItem(productId) {
  return api.delete("/cart/" + productId);
}
export function clearUserCart() {
  return api.delete("/cart");
}

/* ---------------- Wishlist ---------------- */
export function getWishlist() {
  return api.get("/wishlist");
}
export function addProductToWishlist(productId) {
  return api.post("/wishlist", { productId: productId });
}
export function removeProductFromWishlist(productId) {
  return api.delete("/wishlist/" + productId);
}

/* ---------------- Addresses ---------------- */
export function getAddresses() {
  return api.get("/addresses");
}
export function addAddress(data) {
  return api.post("/addresses", data);
}
export function removeAddress(id) {
  return api.delete("/addresses/" + id);
}

/* ---------------- Orders & Payment ---------------- */
// Cash on delivery
export function createCashOrder(cartId, shippingAddress) {
  return api.post("/orders/" + cartId, { shippingAddress: shippingAddress });
}
// Online payment (Stripe). The API sends the user back to "url" after payment.
export function createCheckoutSession(cartId, returnUrl, shippingAddress) {
  return api.post(
    "/orders/checkout-session/" + cartId,
    { shippingAddress: shippingAddress },
    { params: { url: returnUrl } }
  );
}
export function getUserOrders(userId) {
  return api.get("/orders/user/" + userId);
}
