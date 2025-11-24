export const TMDB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
};

export const fetchMovies = async ({ query }: { query: string }) => {
  try {

    const endpoint = query
      ? `${TMDB_CONFIG.BASE_URL}/search/movie?api_key=${TMDB_CONFIG.API_KEY}&query=${encodeURIComponent(query)}`
      : `${TMDB_CONFIG.BASE_URL}/discover/movie?api_key=${TMDB_CONFIG.API_KEY}&sort_by=popularity.desc`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to fetch movies");
    }

    const data = await response.json();
    return data.results;

  } catch (err) {
    console.log("🔥 Error fetching movies =>", err);
    return [];
  }
};

export const fetchMovieCredits = async (movieId: number) => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/${movieId}/credits?api_key=${TMDB_CONFIG.API_KEY}`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to fetch movie credits");
    }

    const data = await response.json();
    return data.cast.slice(0, 3);

  } catch (err) {
    console.log("🔥 Error fetching movie credits =>", err);
    return [];
  }
};

export const fetchMovieDetails = async (movieId: number) => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to fetch movie details");
    }

    const data = await response.json();
    return data;

  } catch (err) {
    console.log("🔥 Error fetching movie details =>", err);
    return null;
  }
};

export const searchPerson = async (query: string) => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/search/person?api_key=${TMDB_CONFIG.API_KEY}&query=${encodeURIComponent(query)}`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to search person");
    }

    const data = await response.json();
    return data.results;

  } catch (err) {
    console.log("🔥 Error searching person =>", err);
    return [];
  }
};

export const multiSearch = async (query: string) => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/search/multi?api_key=${TMDB_CONFIG.API_KEY}&query=${encodeURIComponent(query)}`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to perform multi search");
    }

    const data = await response.json();
    return data.results;

  } catch (err) {
    console.log("🔥 Error performing multi search =>", err);
    return [];
  }
};

export const getPersonMovies = async (personId: number) => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/person/${personId}/movie_credits?api_key=${TMDB_CONFIG.API_KEY}`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to fetch person movies");
    }

    const data = await response.json();
    return data.cast;

  } catch (err) {
    console.log("🔥 Error fetching person movies =>", err);
    return [];
  }
};

export const fetchMovieVideos = async (movieId: number) => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/${movieId}/videos?api_key=${TMDB_CONFIG.API_KEY}`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to fetch movie videos");
    }

    const data = await response.json();
    return data.results;

  } catch (err) {
    console.log("🔥 Error fetching movie videos =>", err);
    return [];
  }
};
