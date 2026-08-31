import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "nezer-cart";

function getInitialCart(userId) {
  if (!userId) return [];
  try {
    const storedCart = localStorage.getItem(`${CART_STORAGE_KEY}-${userId}`);

    if (!storedCart) {
      return [];
    }

    const parsedCart = JSON.parse(storedCart);

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error("Unable to restore cart:", error);
    return [];
  }
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    setCartItems(getInitialCart(user?.id));
  }, [user?.id]);

  useEffect(() => {
    if (!user?.id) return;
    try {
      localStorage.setItem(`${CART_STORAGE_KEY}-${user.id}`, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cartItems, user?.id]);

  const addToCart = useCallback((product, quantity = 1, options = {}) => {
    if (!product?.id || !user) {
      return false;
    }

    const selectedSize = options.size ?? null;
    const selectedColor = options.color ?? null;

    setCartItems((currentItems) => {
      const existingIndex = currentItems.findIndex(
        (item) =>
          item.productId === product.id &&
          item.size === selectedSize &&
          item.color === selectedColor
      );

      if (existingIndex === -1) {
        return [
          ...currentItems,
          {
            id: `${product.id}-${selectedSize ?? "default"}-${
              selectedColor ?? "default"
            }`,
            productId: product.id,
            name: product.name,
            slug: product.slug,
            image: product.images?.[0] ?? "",
            price: Number(product.price) || 0,
            currency: product.currency ?? "$",
            size: selectedSize,
            color: selectedColor,
            quantity: Math.max(1, quantity),
          },
        ];
      }

      return currentItems.map((item, index) =>
        index === existingIndex
          ? {
              ...item,
              quantity: item.quantity + Math.max(1, quantity),
            }
          : item
      );
    });
    return true;
  }, [user]);

  const removeFromCart = useCallback((cartItemId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== cartItemId)
    );
  }, []);

  const increaseQuantity = useCallback((cartItemId) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === cartItemId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  }, []);

  const decreaseQuantity = useCallback((cartItemId) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === cartItemId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const updateQuantity = useCallback((cartItemId, quantity) => {
    const safeQuantity = Math.floor(Number(quantity));

    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === cartItemId
            ? {
                ...item,
                quantity: safeQuantity,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const isInCart = useCallback(
    (productId) => {
      return cartItems.some((item) => item.productId === productId);
    },
    [cartItems]
  );

  const totalQuantity = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  const value = useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      updateQuantity,
      clearCart,
      isInCart,
      totalQuantity,
      subtotal,
    }),
    [
      cartItems,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      updateQuantity,
      clearCart,
      isInCart,
      totalQuantity,
      subtotal,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCartContext must be used inside a CartProvider."
    );
  }

  return context;
}

export default CartContext;