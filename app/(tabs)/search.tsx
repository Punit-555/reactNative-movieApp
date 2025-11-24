import { useState, useEffect } from "react";
import { View, Text, ActivityIndicator, FlatList, Image, TouchableOpacity } from "react-native";

import { images } from "@/constants/images";
import { icons } from "@/constants/icons";


import { fetchMovies, multiSearch, getPersonMovies } from "@/services/api";
import SearchBar from "../components/SearchBar";
import useFetch from "@/services/useFetch";
import MovieCard from "../components/MovieCard";
import { useSavedMovies } from "@/contexts/SavedMoviesContext";

type SearchFilter = "all" | "movies" | "artists" | "saved";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFilter, setSearchFilter] = useState<SearchFilter>("all");
  const [displayMovies, setDisplayMovies] = useState<Movie[]>([]);
  const { savedMovies } = useSavedMovies();

  const {
    data: searchResults = [],
    loading,
    error,
    refetch: loadResults,
    reset,
  } = useFetch(() => {
    if (searchFilter === "movies") {
      return fetchMovies({ query: searchQuery });
    } else {
      return multiSearch(searchQuery);
    }
  }, false);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
  };

  // Process search results based on filter
  useEffect(() => {
    if (searchFilter === "saved") {
      if (searchQuery.trim()) {
        const filtered = savedMovies.filter((movie) =>
          movie.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setDisplayMovies(filtered);
      } else {
        setDisplayMovies(savedMovies);
      }
      return;
    }

    if (!searchResults || searchResults.length === 0) {
      setDisplayMovies([]);
      return;
    }

    if (searchFilter === "movies") {
      setDisplayMovies(searchResults as Movie[]);
    } else if (searchFilter === "all") {
      const movies = (searchResults as any[]).filter(
        (item) => item.media_type === "movie"
      );
      setDisplayMovies(movies);
    } else if (searchFilter === "artists") {
      const persons = (searchResults as any[]).filter(
        (item) => item.media_type === "person"
      );

      if (persons.length > 0) {
        const fetchPersonMovies = async () => {
          const allMovies: Movie[] = [];
          for (const person of persons.slice(0, 5)) {
            const personMovies = await getPersonMovies(person.id);
            allMovies.push(...personMovies.slice(0, 6));
          }

          const uniqueMovies = Array.from(
            new Map(allMovies.map((m) => [m.id, m])).values()
          );
          setDisplayMovies(uniqueMovies);
        };
        fetchPersonMovies();
      }
    }
  }, [searchResults, searchFilter, savedMovies, searchQuery]);

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim()) {
        await loadResults();
      } else {
        reset();
        setDisplayMovies([]);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, searchFilter]);

  const FilterButton = ({ label, value }: { label: string; value: SearchFilter }) => (
    <TouchableOpacity
      onPress={() => setSearchFilter(value)}
      className={`px-4 py-2 rounded-full ${
        searchFilter === value ? "bg-slate-700" : "bg-black/15"
      }`}
    >
      <Text className={`font-semibold ${searchFilter === value ? "text-white" : "text-white"}`}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-red-400 text-white">
      <Image
        source={images.bg}
        className="flex-1 absolute w-full z-0"
        resizeMode="cover"
      />

      <FlatList
        className="px-5"
        data={displayMovies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <MovieCard movie={item} />}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 16,
          marginVertical: 16,
        }}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <>
            <View className="w-full flex-row justify-center mt-20 items-center">
              <Image source={icons.logo} className="w-12 h-10" />
            </View>

            <View className="my-5">
              <SearchBar
                placeholder="*** Search for movies or artists ***"
                value={searchQuery}
                onChangeText={handleSearch}
              />
            </View>

            <View className="flex-row gap-2 mb-3">
              <FilterButton label="All" value="all" />
              <FilterButton label="Movies" value="movies" />
              <FilterButton label="Artists" value="artists" />
              <FilterButton label="Saved" value="saved" />
            </View>

            {loading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                className="my-3"
              />
            )}

            {error && (
              <Text className="text-red-500 px-5 my-3">
                Error: {error.message}
              </Text>
            )}

            {!loading &&
              !error &&
              displayMovies?.length > 0 && (
                <Text className="text-xl text-white font-bold">
                  {searchFilter === "saved" ? (
                    searchQuery.trim() ? (
                      <>
                        Saved Movies matching{" "}
                        <Text className="text-accent">{searchQuery}</Text>
                      </>
                    ) : (
                      "Saved Movies"
                    )
                  ) : searchQuery.trim() ? (
                    <>
                      Search Results for{" "}
                      <Text className="text-accent">{searchQuery}</Text>
                      {searchFilter === "artists" && (
                        <Text className="text-sm text-gray-300"> (Movies by artists)</Text>
                      )}
                    </>
                  ) : null}
                </Text>
              )}
          </>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View className="mt-10 px-5">
              <Text className="text-center text-gray-500">
                {searchFilter === "saved"
                  ? searchQuery.trim()
                    ? "No saved movies match your search"
                    : "No saved movies yet. Start saving movies by tapping the bookmark icon!"
                  : searchQuery.trim()
                  ? `No ${searchFilter === "all" ? "results" : searchFilter} found`
                  : "Start typing to search for movies or artists"}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default Search;
