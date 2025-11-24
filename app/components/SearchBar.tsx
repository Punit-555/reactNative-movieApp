import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'

interface ISearchBar {
    placeholder: string;
    onPress?: () => void;
    value?: string;
    onChangeText?: (text: string) => void;
}

const SearchBar = ({placeholder, onPress, value, onChangeText}: ISearchBar) => {
    

  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.7 : 1}
      onPress={onPress}
      disabled={!onPress}
    >
      <View className='flex-row items-center bg-black rounded-full font-bold px-5 py-2'>
        <Image source={icons.search} className='size-5' resizeMode="contain" tintColor={"#ab8bff"} />
        <TextInput
         placeholder={placeholder}
         value={value}
         onChangeText={onChangeText}
         placeholderTextColor={"#a8b5db"}
         className='flex-1 ml-2 text-white font-bold'
         editable={!!onChangeText}
        />
      </View>
    </TouchableOpacity>
  )
}

export default SearchBar