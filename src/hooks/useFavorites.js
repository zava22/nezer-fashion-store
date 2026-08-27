import { useFavoritesContext } from "../context/FavoritesContext";

export function useFavorites() {
  return useFavoritesContext();
}

export default useFavorites;