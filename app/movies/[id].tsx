import {
  Text,
  View,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Linking
} from 'react-native'
import React from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { fetchMovieDetails, fetchMovieCredits, fetchMovieVideos } from '@/services/api'
import useFetch from '@/services/useFetch'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { useSavedMovies } from '@/contexts/SavedMoviesContext'

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { isSaved, toggleSaved } = useSavedMovies();

  const {
    data: movie,
    loading: movieLoading,
    error: movieError,
  } = useFetch(() => fetchMovieDetails(Number(id)), true);

  const {
    data: cast = [],
    loading: castLoading,
  } = useFetch(() => fetchMovieCredits(Number(id)), true);

  const {
    data: videos = [],
  } = useFetch(() => fetchMovieVideos(Number(id)), true);

  const loading = movieLoading || castLoading;

  // Get the official trailer or first available video
  const trailer = (videos as MovieVideo[]).find(
    (video: MovieVideo) => video.type === 'Trailer' && video.site === 'YouTube' && video.official
  ) || (videos as MovieVideo[]).find(
    (video: MovieVideo) => video.type === 'Trailer' && video.site === 'YouTube'
  );

  const handlePlayTrailer = () => {
    if (trailer) {
      const youtubeUrl = `https://www.youtube.com/watch?v=${trailer.key}`;
      Linking.openURL(youtubeUrl);
    }
  };

  const handleSaveToggle = () => {
    if (movieDetails) {
      // Convert MovieDetails to Movie format for saving
      const movieToSave: Movie = {
        id: movieDetails.id,
        title: movieDetails.title,
        adult: movieDetails.adult,
        backdrop_path: movieDetails.backdrop_path || '',
        genre_ids: movieDetails.genres?.map(g => g.id) || [],
        original_language: movieDetails.original_language,
        original_title: movieDetails.original_title,
        overview: movieDetails.overview || '',
        popularity: movieDetails.popularity,
        poster_path: movieDetails.poster_path || '',
        release_date: movieDetails.release_date,
        video: movieDetails.video,
        vote_average: movieDetails.vote_average,
        vote_count: movieDetails.vote_count,
      };
      toggleSaved(movieToSave);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator size="large" color="#ab8bff" />
      </View>
    );
  }

  if (movieError || !movie) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <Text className="text-white text-lg">Failed to load movie details</Text>
      </View>
    );
  }

  const movieDetails = movie as MovieDetails;

  return (
    <View className="flex-1 bg-black">
      <Image
        source={images.bg}
        className="absolute w-full h-full"
        resizeMode="cover"
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Backdrop Image */}
        <View className="relative">
          <Image
            source={{
              uri: movieDetails.backdrop_path
                ? `https://image.tmdb.org/t/p/w1280${movieDetails.backdrop_path}`
                : `https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`
            }}
            className="w-full h-64"
            resizeMode="cover"
          />

          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="absolute top-12 left-5 bg-black/70 rounded-full p-3"
          >
            <Image source={icons.arrow} className="w-6 h-6" tintColor="#fff" />
          </TouchableOpacity>

          {/* Save Button */}
          <TouchableOpacity
            onPress={handleSaveToggle}
            className="absolute top-12 right-5 bg-black/70 rounded-full p-3"
            activeOpacity={0.7}
          >
            <Image
              source={icons.save}
              className="w-6 h-6"
              tintColor={isSaved(Number(id)) ? "#FFD700" : "#FFFFFF"}
            />
          </TouchableOpacity>

          {/* Gradient Overlay */}
          <View className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black" />
        </View>

        <View className="px-5 -mt-10">
          {/* Movie Poster and Title */}
          <View className="flex-row">
            <Image
              source={{
                uri: movieDetails.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`
                  : 'https://via.placeholder.com/150x225?text=No+Image'
              }}
              className="w-32 h-48 rounded-lg"
              resizeMode="cover"
            />

            <View className="flex-1 ml-4 justify-end">
              <Text className="text-white text-2xl font-bold">
                {movieDetails.title}
              </Text>

              {movieDetails.release_date && (
                <Text className="text-gray-400 text-sm mt-1">
                  {new Date(movieDetails.release_date).getFullYear()}
                </Text>
              )}

              {/* Rating */}
              <View className="flex-row items-center mt-2">
                <Image source={icons.star} className="w-5 h-5" tintColor="#FFD700" />
                <Text className="text-white text-lg font-bold ml-2">
                  {movieDetails.vote_average.toFixed(1)}
                </Text>
                <Text className="text-gray-400 text-sm ml-1">
                  ({movieDetails.vote_count} votes)
                </Text>
              </View>

              {/* Runtime */}
              {movieDetails.runtime && (
                <Text className="text-gray-400 text-sm mt-2">
                  {Math.floor(movieDetails.runtime / 60)}h {movieDetails.runtime % 60}min
                </Text>
              )}
            </View>
          </View>

          {/* Genres */}
          {movieDetails.genres && movieDetails.genres.length > 0 && (
            <View className="flex-row flex-wrap gap-2 mt-5">
              {movieDetails.genres.map((genre) => (
                <View key={genre.id} className="bg-accent/20 px-3 py-1 rounded-full">
                  <Text className="text-accent text-sm">{genre.name}</Text>
                </View>
              ))}
            </View>
          )}

          {/* View Trailer Button */}
          {trailer && (
            <TouchableOpacity
              onPress={handlePlayTrailer}
              className="bg-accent mt-5 rounded-lg py-3 px-5 flex-row items-center justify-center"
              activeOpacity={0.8}
            >
              <Image source={icons.play} className="w-6 h-6 mr-2" tintColor="#fff" />
              <Text className="text-white text-9xl font-bold">View Trailer</Text>
            </TouchableOpacity>
          )}

          {/* Tagline */}
          {movieDetails.tagline && (
            <Text className="text-gray-300 italic text-base mt-4">
              "{movieDetails.tagline}"
            </Text>
          )}

          {/* Overview */}
          <View className="mt-5">
            <Text className="text-white text-xl font-bold mb-2">Overview</Text>
            <Text className="text-gray-300 text-base leading-6">
              {movieDetails.overview || 'No overview available.'}
            </Text>
          </View>

          {/* Cast */}
          {cast.length > 0 && (
            <View className="mt-6">
              <Text className="text-white text-xl font-bold mb-3">Cast</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {cast.map((actor: CastMember) => (
                  <View key={actor.id} className="mr-4 items-center" style={{ width: 100 }}>
                    <Image
                      source={{
                        uri: actor.profile_path
                          ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                          : 'https://via.placeholder.com/100x150?text=No+Image'
                      }}
                      className="w-24 h-24 rounded-full"
                      resizeMode="cover"
                    />
                    <Text className="text-white text-sm font-semibold mt-2 text-center" numberOfLines={2}>
                      {actor.name}
                    </Text>
                    <Text className="text-gray-400 text-xs text-center" numberOfLines={2}>
                      {actor.character}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}

          {/* Additional Info */}
          <View className="mt-6 mb-10">
            <Text className="text-white text-xl font-bold mb-3">Additional Information</Text>

            {movieDetails.status && (
              <View className="flex-row mb-2">
                <Text className="text-gray-400 w-32">Status:</Text>
                <Text className="text-white flex-1">{movieDetails.status}</Text>
              </View>
            )}

            {movieDetails.budget > 0 && (
              <View className="flex-row mb-2">
                <Text className="text-gray-400 w-32">Budget:</Text>
                <Text className="text-white flex-1">
                  ${movieDetails.budget.toLocaleString()}
                </Text>
              </View>
            )}

            {movieDetails.revenue > 0 && (
              <View className="flex-row mb-2">
                <Text className="text-gray-400 w-32">Revenue:</Text>
                <Text className="text-white flex-1">
                  ${movieDetails.revenue.toLocaleString()}
                </Text>
              </View>
            )}

            {movieDetails.original_language && (
              <View className="flex-row mb-2">
                <Text className="text-gray-400 w-32">Language:</Text>
                <Text className="text-white flex-1 uppercase">
                  {movieDetails.original_language}
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

export default MovieDetails