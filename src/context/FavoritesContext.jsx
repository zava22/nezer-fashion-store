import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const FavoritesContext = createContext(null);

const FAVORITES_STORAGE_KEY = "nezer-favorites";

function getInitialFavorites() {
  try {
    const storedFavorites = localStorage.getItem(
      FAVORITES_STORAGE_KEY
    );

    if (!storedFavorites) {
      return [];
    }

    const parsedFavorites = JSON.parse(storedFavorites);

    return Array.isArray(parsedFavorites) ? parsedFavorites : [];
  } catch (error) {
    console.error("Unable to restore favorites:", error);
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(getInitialFavorites);

  useEffect(() => {
    try {
      localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch (error) {
      console.error("Unable to save favorites:", error);
    }
  }, [favorites]);

  const addFavorite = useCallback((product) => {
    if (!product?.id) {
      return;
    }

    setFavorites((currentFavorites) => {
      const alreadyExists = currentFavorites.some(
        (item) =>
          typeof item === "object"
            ? item.id === product.id
            : item === product.id
      );

      if (alreadyExists) {
        return currentFavorites;
      }

      return [...currentFavorites, product];
    });
  }, []);

  const removeFavorite = useCallback((productId) => {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((item) =>
        typeof item === "object"
          ? item.id !== productId
          : item !== productId
      )
    );
  }, []);

  const toggleFavorite = useCallback((product) => {
    if (!product?.id) {
      return;
    }

    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some((item) =>
        typeof item === "object"
          ? item.id === product.id
          : item === product.id
      );

      if (exists) {
        return currentFavorites.filter((item) =>
          typeof item === "object"
            ? item.id !== product.id
            : item !== product.id
        );
      }

      return [...currentFavorites, product];
    });
  }, []);

  const isFavorite = useCallback(
    (productId) => {
      return favorites.some((item) =>
        typeof item === "object"
          ? item.id === productId
          : item === productId
      );
    },
    [favorites]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  const favoriteCount = favorites.length;

  const value = useMemo(
    () => ({
      favorites,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      isFavorite,
      clearFavorites,
      favoriteCount,
    }),
    [
      favorites,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      isFavorite,
      clearFavorites,
      favoriteCount,
    ]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavoritesContext() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavoritesContext must be used inside a FavoritesProvider."
    );
  }

  return context;
}

export default FavoritesContext;