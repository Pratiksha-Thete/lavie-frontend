
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  // CART STATE
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("lavieCart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Error loading cart:", error);
      return [];
    }
  });

  // WISHLIST STATE
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem("lavieWishlist");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
      console.error("Error loading wishlist:", error);
      return [];
    }
  });

  // SAVE CART
  useEffect(() => {
    localStorage.setItem("lavieCart", JSON.stringify(cartItems));
  }, [cartItems]);

  // SAVE WISHLIST
  useEffect(() => {
    localStorage.setItem("lavieWishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // ADD TO CART
  const addToCart = (product) => {
    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => item._id === product._id
      );

      if (existingProduct) {
        return previousItems.map((item) =>
          item._id === product._id
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, item.stock)
              }
            : item
        );
      }

      return [
        ...previousItems,
        {
          ...product,
          quantity: 1
        }
      ];
    });
  };

  // REMOVE FROM CART
  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item._id !== productId)
    );
  };

  // UPDATE CART QUANTITY
  const updateQuantity = (productId, quantity) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item._id === productId
          ? {
              ...item,
              quantity: Math.max(1, Math.min(quantity, item.stock))
            }
          : item
      )
    );
  };

  // CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };

  // ADD TO WISHLIST
  const addToWishlist = (product) => {
    setWishlistItems((previousItems) => {
      const alreadyExists = previousItems.some(
        (item) => item._id === product._id
      );

      if (alreadyExists) {
        return previousItems;
      }

      return [...previousItems, product];
    });
  };

  // REMOVE FROM WISHLIST
  const removeFromWishlist = (productId) => {
    setWishlistItems((previousItems) =>
      previousItems.filter((item) => item._id !== productId)
    );
  };

  // TOGGLE WISHLIST
  const toggleWishlist = (product) => {
    setWishlistItems((previousItems) => {
      const alreadyExists = previousItems.some(
        (item) => item._id === product._id
      );

      if (alreadyExists) {
        return previousItems.filter(
          (item) => item._id !== product._id
        );
      }

      return [...previousItems, product];
    });
  };

  // CHECK WISHLIST
  const isWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => item._id === productId
    );
  };

  // CART COUNT
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // CART TOTAL
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // WISHLIST COUNT
  const wishlistCount = wishlistItems.length;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,

        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isWishlisted,
        wishlistCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
