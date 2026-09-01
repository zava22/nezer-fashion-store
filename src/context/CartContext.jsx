import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "./AuthContext";
import {
  addCartItem,
  clearRemoteCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../services/api";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [isCartLoading, setIsCartLoading] = useState(false);

  useEffect(() => {
    let active = true;
    if (!user?.id) {
      setCartItems([]);
      return undefined;
    }
    setIsCartLoading(true);
    getCart()
      .then((result) => active && setCartItems(result.items || []))
      .catch((error) => active && console.error("Unable to restore cart:", error))
      .finally(() => active && setIsCartLoading(false));
    return () => { active = false; };
  }, [user?.id]);

  const addToCart = useCallback(async (product, quantity = 1, options = {}) => {
    if (!product?.id || !user) return false;
    try {
      const result = await addCartItem({
        productId: product.id,
        quantity,
        size: options.size ?? "",
        color: options.color ?? "",
      });
      setCartItems(result.items || []);
      return true;
    } catch (error) {
      console.error("Unable to add cart item:", error);
      return false;
    }
  }, [user]);

  const removeFromCart = useCallback(async (cartItemId) => {
    try {
      const result = await removeCartItem(cartItemId);
      setCartItems(result.items || []);
    } catch (error) {
      console.error("Unable to remove cart item:", error);
    }
  }, []);

  const setItemQuantity = useCallback(async (cartItemId, quantity) => {
    try {
      const result = await updateCartItem(cartItemId, quantity);
      setCartItems(result.items || []);
    } catch (error) {
      console.error("Unable to update cart quantity:", error);
    }
  }, []);

  const increaseQuantity = useCallback((cartItemId) => {
    const item = cartItems.find((entry) => entry.id === cartItemId);
    if (item) setItemQuantity(cartItemId, item.quantity + 1);
  }, [cartItems, setItemQuantity]);

  const decreaseQuantity = useCallback((cartItemId) => {
    const item = cartItems.find((entry) => entry.id === cartItemId);
    if (item) setItemQuantity(cartItemId, Math.max(0, item.quantity - 1));
  }, [cartItems, setItemQuantity]);

  const updateQuantity = useCallback((cartItemId, quantity) => {
    setItemQuantity(cartItemId, Math.max(0, Math.floor(Number(quantity))));
  }, [setItemQuantity]);

  const clearCart = useCallback(async () => {
    if (!user) return;
    try {
      await clearRemoteCart();
      setCartItems([]);
    } catch (error) {
      console.error("Unable to clear cart:", error);
    }
  }, [user]);

  const isInCart = useCallback(
    (productId) => cartItems.some((item) => item.productId === productId),
    [cartItems]
  );

  const totalQuantity = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems]
  );

  const value = useMemo(() => ({
    cartItems,
    isCartLoading,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    updateQuantity,
    clearCart,
    isInCart,
    totalQuantity,
    subtotal,
  }), [
    cartItems,
    isCartLoading,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    updateQuantity,
    clearCart,
    isInCart,
    totalQuantity,
    subtotal,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCartContext must be used inside a CartProvider.");
  return context;
}

export default CartContext;