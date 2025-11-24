import { View, Text, Image, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { fetchMovieCredits } from "@/services/api";
import { icons } from "@/constants/icons";
import { useSavedMovies } from "@/contexts/SavedMoviesContext";

type Props = {
  movie: Movie;
};

const MovieCard = ({ movie }: Props) => {
  const router = useRouter();
  const [cast, setCast] = useState<CastMember[]>([]);
  const { isSaved, toggleSaved } = useSavedMovies();

  useEffect(() => {
    const loadCast = async () => {
      const credits = await fetchMovieCredits(movie.id);
      setCast(credits);
    };
    loadCast();
  }, [movie.id]);

  const handleSaveToggle = (e: any) => {
    e.stopPropagation();
    toggleSaved(movie);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => router.push(`/movies/${movie.id}` as any)}
      className="mb-4"
    >
      <View className="w-[110px] rounded-xl bg-[#1c1b29]">
        <View className="relative">
          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            }}
            className="w-full h-40 rounded-t-xl"
          />

          <TouchableOpacity
            onPress={handleSaveToggle}
            className="absolute top-2 right-2 bg-black/60 rounded-full p-1.5"
            activeOpacity={0.7}
          >
            <Image
              source={icons.save}
              className="w-4 h-4"
              tintColor={isSaved(movie.id) ? "#FFD700" : "#FFFFFF"}
            />
          </TouchableOpacity>
        </View>

        <View className="p-2">
          <Text
            className="text-white text-xs font-semibold mb-1"
            numberOfLines={1}
          >
            {movie.title}
          </Text>

          {/* Rating */}
          <View className="flex-row items-center mb-1">
            <Image source={icons.star} className="w-3 h-3 mr-1" tintColor="#FFD700" />
            <Text className="text-yellow-400 text-xs font-semibold">
              {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
            </Text>
          </View>

          {/* Cast */}
          {cast.length > 0 && (
            <View>
              <Text className="text-gray-400 text-[10px]" numberOfLines={2}>
                {cast.map((actor) => actor.name).join(", ")}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default MovieCard;
