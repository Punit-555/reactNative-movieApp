import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface SavedMoviesContextType {
  savedMovies: Movie[];
  isSaved: (movieId: number) => boolean;
  toggleSaved: (movie: Movie) => Promise<void>;
  loading: boolean;
}

const SavedMoviesContext = createContext<SavedMoviesContextType | undefined>(
  undefined
);

const STORAGE_KEY = "@saved_movies";

export const SavedMoviesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [savedMovies, setSavedMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSavedMovies();
  }, []);

  const loadSavedMovies = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        setSavedMovies(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading saved movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const isSaved = (movieId: number) => {
    return savedMovies.some((movie) => movie.id === movieId);
  };

  const toggleSaved = async (movie: Movie) => {
    try {
      let updatedMovies: Movie[];

      if (isSaved(movie.id)) {
        updatedMovies = savedMovies.filter((m) => m.id !== movie.id);
      } else {
        updatedMovies = [...savedMovies, movie];
      }

      setSavedMovies(updatedMovies);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMovies));
    } catch (error) {
      console.error("Error saving movie:", error);
    }
  };

  return (
    <SavedMoviesContext.Provider
      value={{ savedMovies, isSaved, toggleSaved, loading }}
    >
      {children}
    </SavedMoviesContext.Provider>
  );
};

export const useSavedMovies = () => {
  const context = useContext(SavedMoviesContext);
  if (!context) {
    throw new Error("useSavedMovies must be used within SavedMoviesProvider");
  }
  return context;
};
