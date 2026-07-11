import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { HomeContext } from "@/context/HomeContext";

const Home = () => {
  const {
    journals,
    totalEntries,
    happyDays,
    loading,
    refresh,
    weather,
  } = useContext(HomeContext);

  // Search එක සඳහා state එක
  const [searchQuery, setSearchQuery] = useState("");

  const getWeatherIcon = () => {
    switch (weather?.condition) {
      case "Rain":
        return "rainy";
      case "Clouds":
        return "cloud";
      case "Thunderstorm":
        return "thunderstorm";
      case "Drizzle":
        return "rainy";
      case "Snow":
        return "snow";
      case "Mist":
      case "Fog":
      case "Haze":
        return "cloudy";
      default:
        return "sunny";
    }
  };

  // Search Query එකට අනුව Journals filter කරන logic එක
  const filteredJournals = journals ? journals.filter((item) => {
    const titleMatch = item.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const descMatch = item.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || descMatch;
  }) : [];

  if (loading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-[#F5F8F3]">
        <ActivityIndicator size="large" color="#2E4735" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F5F8F3]">
      <FlatList
        data={filteredJournals} // Filter කරපු data ලයිස්තුව මෙතනට දැම්මා
        keyExtractor={(item) => item.id}
        onRefresh={refresh}
        refreshing={loading}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 120,
        }}
        ListHeaderComponent={
          <>
            {/* HEADER */}
            <View className="flex-row justify-between items-center mt-5">
              <View>
                <Text className="text-gray-500 text-base">Welcome Back 👋</Text>
                <Text className="text-3xl font-black text-[#2E4735] mt-1">
                  EcoSnap
                </Text>
              </View>
              <View className="bg-[#D8F0D0] p-4 rounded-3xl">
                <MaterialCommunityIcons name="leaf" size={28} color="#2E4735" />
              </View>
            </View>

            {/* SEARCH BAR (WORKING) */}
            <View className="bg-white rounded-2xl mt-8 flex-row items-center px-5 h-14">
              <Ionicons name="search" size={22} color="#777" />
              <TextInput
                placeholder="Search journals..."
                placeholderTextColor="#999"
                value={searchQuery}
                onChangeText={setSearchQuery} // State එක update වෙනවා
                className="flex-1 ml-3"
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery("")}>
                  <Ionicons name="close-circle" size={20} color="#999" />
                </TouchableOpacity>
              )}
            </View>

            {/* WEATHER */}
            <View className="bg-[#0A6F63] rounded-3xl mt-7 p-6">
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="text-green-100">Today's Weather</Text>
                  <Text className="text-white text-4xl font-black mt-2">
                    {weather ? `${weather.temperature}°` : "--"}
                  </Text>
                  <Text className="text-green-100 mt-1">
                    {weather
                      ? `${weather.condition} • ${weather.city}`
                      : "Loading location..."}
                  </Text>
                </View>
                <Ionicons name={getWeatherIcon()} size={55} color="#FFD54F" />
              </View>
            </View>

            {/* STATS */}
            <View className="flex-row justify-between mt-7">
              <View className="bg-white rounded-3xl p-5 w-[48%]">
                <Ionicons name="images-outline" size={28} color="#2E4735" />
                <Text className="text-3xl font-black mt-3 text-[#2E4735]">
                  {totalEntries}
                </Text>
                <Text className="text-gray-500">Journal Entries</Text>
              </View>

              <View className="bg-white rounded-3xl p-5 w-[48%]">
                <Ionicons name="happy-outline" size={28} color="#2E4735" />
                <Text className="text-3xl font-black mt-3 text-[#2E4735]">
                  {happyDays}
                </Text>
                <Text className="text-gray-500">Happy Moments</Text>
              </View>
            </View>

            {/* AI CARD */}
            <TouchableOpacity
              onPress={() => router.push("/ai")}
              className="bg-[#D8F0D0] rounded-3xl mt-8 p-6"
            >
              <View className="flex-row items-center">
                <View className="flex-1">
                  <Text className="text-[#2E4735] text-2xl font-black">
                    AI Nature Assistant
                  </Text>
                  <Text className="text-[#4D6B59] mt-2">
                    Generate captions and create journals instantly.
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="robot-excited-outline"
                  size={55}
                  color="#2E4735"
                />
              </View>
            </TouchableOpacity>

            <Text className="text-2xl font-black mt-9 mb-5 text-[#2E4735]">
              Recent Journals
            </Text>
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity className="bg-white rounded-3xl mb-6 overflow-hidden">
            <Image
              source={{
                uri: item.image || "https://picsum.photos/500/300",
              }}
              className="w-full h-56"
            />
            <View className="p-5">
              <Text className="text-xl font-black text-[#2E4735]">
                {item.title}
              </Text>
              <Text className="text-gray-500 mt-2">{item.description}</Text>
              <View className="flex-row items-center mt-3">
                <Ionicons name="location-outline" size={18} color="#666" />
                <Text className="ml-2 text-gray-500">{item.location}</Text>
              </View>
              <View className="bg-[#EDF8EA] self-start px-4 py-2 rounded-full mt-4">
                <Text className="text-[#2E4735] font-bold">{item.mood}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View className="items-center mt-20">
            <MaterialCommunityIcons
              name="notebook-outline"
              size={70}
              color="#BBB"
            />
            <Text className="text-gray-500 mt-4 text-lg">
              {searchQuery ? "No matching journals found" : "No journals found"}
            </Text>
          </View>
        }
      />

      {/* ADD BUTTON */}
      <TouchableOpacity
        onPress={() => router.push("/addJournal")}
        className="absolute bottom-8 right-6 w-16 h-16 rounded-full bg-[#14D24A] justify-center items-center"
      >
        <Ionicons name="add" size={34} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Home;