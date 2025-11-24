import { View, Text, Image, TextInput, ScrollView, Button, TouchableOpacity } from "react-native";
import React from "react";
import { images } from "@/constants/images";

const Profile = () => {
  return (
    <ScrollView className="flex-1 bg-red-400 px-5">
      {/* Header */}
      <View className="w-full items-center mt-10">
        <Image
          source={images.user}
          className="w-28 h-28 rounded-full border-4 border-red-400"
        />
        <Text className="text-white text-2xl font-semibold mt-4">
          Punit Sharma
        </Text>
        <Text className="text-gray-300 text-md mt-1">Movie App User</Text>
      </View>

      {/* Profile Form */}
      <View className="mt-10 bg-[#1a1a1a] p-5 rounded-2xl shadow-lg shadow-red-500/20">
        {/* Name */}
        <View className="mb-5">
          <Text className="text-gray-300 mb-2 ml-1">Full Name</Text>
          <TextInput
            placeholder="Enter your name"
            placeholderTextColor="#777"
            className="bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-700"
          />
        </View>

        {/* Email */}
        <View className="mb-5">
          <Text className="text-gray-300 mb-2 ml-1">Email</Text>
          <TextInput
            placeholder="Enter your email"
            placeholderTextColor="#777"
            keyboardType="email-address"
            className="bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-700"
          />
        </View>

        {/* Phone */}
        <View className="mb-5">
          <Text className="text-gray-300 mb-2 ml-1">Phone Number</Text>
          <TextInput
            placeholder="Enter your phone"
            placeholderTextColor="#777"
            keyboardType="numeric"
            className="bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-700"
          />
        </View>

        {/* City */}
        <View className="mb-5">
          <Text className="text-gray-300 mb-2 ml-1">City</Text>
          <TextInput
            placeholder="Enter your city"
            placeholderTextColor="#777"
            className="bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-700"
          />
        </View>

      <TouchableOpacity
          activeOpacity={0.8}
          className="bg-red-500 py-3 rounded-xl mt-4 shadow-lg shadow-red-300"
        >
          <Text className="text-white text-center text-lg font-semibold">
            Update
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Profile;
