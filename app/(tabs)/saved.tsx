import { View, Text, FlatList, Image, ActivityIndicator } from 'react-native';
import React from 'react';
import { useSavedMovies } from '@/contexts/SavedMoviesContext';
import MovieCard from '../components/MovieCard';
import { images } from '@/constants/images';
import { icons } from '@/constants/icons';

const Saved = () => {
  const { savedMovies, loading } = useSavedMovies();

  return (
    <View className="flex-1 bg-red-400">
      <Image
        source={images.bg}
        className="flex-1 absolute w-full z-0"
        resizeMode="cover"
      />

      <FlatList
        className="px-5"
        data={savedMovies}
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
            <View className="w-full flex-row justify-center mt-20 items-center mb-5">
              <Image source={icons.logo} className="w-12 h-10 mr-3" />
              <Text className="text-3xl text-white font-bold">Saved Movies</Text>
            </View>

            {loading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                className="my-3"
              />
            )}

            {!loading && savedMovies.length > 0 && (
              <Text className="text-lg text-white font-semibold mb-3">
                {savedMovies.length} {savedMovies.length === 1 ? 'movie' : 'movies'} saved
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          !loading ? (
            <View className="mt-20 px-5">
              <Text className="text-center text-white text-lg font-semibold mb-3">
                No saved movies yet
              </Text>
              <Text className="text-center text-gray-300">
                Start exploring and save your favorite movies by tapping the bookmark icon!
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default Saved;
