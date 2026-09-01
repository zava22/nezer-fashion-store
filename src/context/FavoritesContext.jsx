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
  addFavorite as addRemoteFavorite,
  clearRemoteFavorites,
  getFavorites,
  removeFavorite as removeRemoteFavorite,
} from "../services/api";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    let active = true;
    if (!user?.id) {
      setFavorites([]);
      return undefined;
    }
    getFavorites()
      .then((result) => active && setFavorites(result.favorites || []))
      .catch((error) => active && console.error("Unable to restore favorites:", error));
    return () => { active = false; };
  }, [user?.id]);

  const addFavorite = useCallback(async (product) => {
    if (!product?.id || !user) return;
    try {
      const result = await addRemoteFavorite(product.id);
      setFavorites(result.favorites || []);
    } catch (error) {
      console.error("Unable to save favorite:", error);
    }
  }, [user]);

  const removeFavorite = useCallback(async (productId) => {
    try {
      const result = await removeRemoteFavorite(productId);
      setFavorites(result.favorites || []);
    } catch (error) {
      console.error("Unable to remove favorite:", error);
    }
  }, []);

  const toggleFavorite = useCallback((product) => {
    if (!product?.id || !user) return;
    const exists = favorites.some((item) => item.id === product.id);
    return exists ? removeFavorite(product.id) : addFavorite(product);
  }, [favorites, user, removeFavorite, addFavorite]);

  const isFavorite = useCallback(
    (productId) => favorites.some((item) => item.id === productId),
    [favorites]
  );

  const clearFavorites = useCallback(async () => {
    if (!user) return;
    try {
      await clearRemoteFavorites();
      setFavorites([]);
    } catch (error) {
      console.error("Unable to clear favorites:", error);
    }
  }, [user]);

  const value = useMemo(() => ({
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    favoriteCount: favorites.length,
  }), [favorites, addFavorite, removeFavorite, toggleFavorite, isFavorite, clearFavorites]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavoritesContext() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavoritesContext must be used inside a FavoritesProvider.");
  return context;
}

export default FavoritesContext;