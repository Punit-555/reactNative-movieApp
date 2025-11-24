import { View, Image, ScrollView, Text, ActivityIndicator, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "../components/SearchBar";
import { useRouter } from "expo-router";
import { fetchMovies } from "@/services/api";
import MovieCard from "../components/MovieCard";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
};

const Index = () => {
  const router = useRouter();
  const [moviesLoading, setMovieLoading] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const load = async () => {
      setMovieLoading(true);
      try {
        const movieData = await fetchMovies({ query: "" });
        setMovies(movieData);
      } catch (error) {
        console.log("Error fetching:", error);
      } finally {
        setMovieLoading(false);
      }
    };
    load();
  }, []);

  return (
    <View className="flex-1 bg-red-400">
      <Image source={images.bg} className="w-full absolute" />

      <ScrollView
        contentContainerStyle={{
          minHeight: "100%",
          paddingBottom: 20,
          paddingHorizontal: 16,
        }}
      >
        {/* Logo */}
        <View className="flex align-middle items-center w-full flex-col gap-2 mt-10 mb-4">
          <Image source={icons.logo} className="w-12 h-10" /> 
          <Text className="font-bold text-xl"> MovieFlix</Text>
          </View>

        {/* Search Bar */}
        <View className="mb-6">
          <SearchBar
            placeholder="Search for a movie"
            onPress={() => router.push("/search")}
          />
        </View>

        {/* Popular Movies */}
        <Text className="text-white text-xl font-bold mb-4">
          Popular Movies
        </Text>

        {moviesLoading ? (
          <ActivityIndicator size="large" color="#fff" />
        ) : (
          <FlatList
            data={movies}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            renderItem={({ item }) => <MovieCard movie={item} />}
            columnWrapperStyle={{
              justifyContent: "space-between",
              marginBottom: 16,
            }}
            scrollEnabled={false}
          />
        )}
      </ScrollView>
    </View>
  );
};

export default Index;
