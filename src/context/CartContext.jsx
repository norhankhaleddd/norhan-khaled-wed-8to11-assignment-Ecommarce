import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "./AuthContext";
import {
  getCart,
  addProductToCart,
  updateCartItemCount,
  removeCartItem,
  clearUserCart,
  getErrorMessage,
} from "../api/api";

const CartContext = createContext();

const emptyCart = { cartId: null, products: [], totalCartPrice: 0, count: 0 };

export function CartProvider({ children }) {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [cart, setCart] = useState(emptyCart);
  const [cartLoading, setCartLoading] = useState(false);
  // id of the product that is being added right now (to disable its button)
  const [addingId, setAddingId] = useState(null);

  // Get the cart from the API
  async function loadCart() {
    setCartLoading(true);
    try {
      const res = await getCart();
      const cartData = res.data.data || {};
      const products = cartData.products || [];
      setCart({
        cartId: cartData._id || res.data.cartId || null,
        products: products,
        totalCartPrice: cartData.totalCartPrice || 0,
        count: res.data.numOfCartItems !== undefined ? res.data.numOfCartItems : products.length,
      });
    } catch (error) {
      // when the user has no cart yet the API sends 404, so we show an empty cart
      setCart(emptyCart);
    }
    setCartLoading(false);
  }

  // Load the cart when the user logs in, clear it when the user logs out
  useEffect(
    function () {
      if (token) {
        loadCart();
      } else {
        setCart(emptyCart);
      }
    },
    [token]
  );

  async function addToCart(productId) {
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }
    setAddingId(productId);
    try {
      const res = await addProductToCart(productId);
      toast.success(res.data.message || "Product added to cart");
      await loadCart();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
    setAddingId(null);
  }

  async function updateCount(productId, count) {
    if (count < 1) return;
    try {
      await updateCartItemCount(productId, count);
      await loadCart();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  async function removeFromCart(productId) {
    try {
      await removeCartItem(productId);
      toast.success("Product removed from cart");
      await loadCart();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  async function clearCart() {
    try {
      await clearUserCart();
      toast.success("Cart cleared");
      setCart(emptyCart);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  const value = {
    cart,
    cartLoading,
    addingId,
    loadCart,
    addToCart,
    updateCount,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
