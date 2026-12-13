import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "./AuthContext";
import {
  getWishlist,
  addProductToWishlist,
  removeProductFromWishlist,
  getErrorMessage,
} from "../api/api";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  async function loadWishlist() {
    setWishlistLoading(true);
    try {
      const res = await getWishlist();
      setWishlist(res.data.data || []);
    } catch (error) {
      setWishlist([]);
    }
    setWishlistLoading(false);
  }

  useEffect(
    function () {
      if (token) {
        loadWishlist();
      } else {
        setWishlist([]);
      }
    },
    [token]
  );

  function isInWishlist(productId) {
    return wishlist.some(function (item) {
      return item._id === productId;
    });
  }

  async function addToWishlist(productId) {
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }
    try {
      await addProductToWishlist(productId);
      toast.success("Added to wishlist");
      await loadWishlist();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  async function removeFromWishlist(productId) {
    try {
      await removeProductFromWishlist(productId);
      toast.success("Removed from wishlist");
      // remove it from the screen right away
      setWishlist(
        wishlist.filter(function (item) {
          return item._id !== productId;
        })
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  // Heart button: add if not in wishlist, remove if it is
  function toggleWishlist(productId) {
    if (isInWishlist(productId)) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  }

  const value = {
    wishlist,
    wishlistLoading,
    isInWishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  return useContext(WishlistContext);
}
