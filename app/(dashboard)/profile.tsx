import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Switch,
  Alert,
  Dimensions,
  ScrollView,
} from "react-native";
import React, { useState, useEffect, useContext } from "react";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { signOut, onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/service/firebase";
import { router } from "expo-router";
import { HomeContext } from "@/context/HomeContext";

const { height } = Dimensions.get("window");

const Profile = () => {
  const { totalEntries, happyDays } = useContext(HomeContext);
  const [darkMode, setDarkMode] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
      } else {
        router.replace("/login");
      }
    });

    return unsubscribe;
  }, []);

  const handleLogout = () => {
    Alert.alert(
      "Logout 🌿",
      "Are you sure you want to logout from EcoSnap?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              await signOut(auth);
              router.replace("/login");
            } catch (error) {
              Alert.alert("Logout Failed");
            }
          },
        },
      ]
    );
  };

  const getUserInitial = () => {
    if (currentUser?.displayName) {
      return currentUser.displayName.charAt(0).toUpperCase();
    }
    if (currentUser?.email) {
      return currentUser.email.charAt(0).toUpperCase();
    }
    return "U";
  };

  return (
    <View className="flex-1 bg-[#F7FAF7]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* PROFILE HEADER */}
        <View
          className="bg-green-700 justify-end items-center pb-8"
          style={{
            height: height * 0.32,
            borderBottomLeftRadius: 35,
            borderBottomRightRadius: 35,
          }}
        >
          {currentUser?.photoURL ? (
            <Image
              source={{ uri: currentUser.photoURL }}
              className="w-28 h-28 rounded-full border-4 border-white"
            />
          ) : (
            <View className="w-28 h-28 rounded-full bg-white justify-center items-center">
              <Text className="text-4xl font-bold text-green-700">
                {getUserInitial()}
              </Text>
            </View>
          )}

          <Text className="text-white text-2xl font-bold mt-4">
            {currentUser?.displayName || "Eco User"}
          </Text>

          <Text className="text-green-100 mt-1">
            {currentUser?.email}
          </Text>
        </View>

        {/* STATISTICS */}
        <View className="mx-5 -mt-8 bg-white rounded-3xl p-6">
          <View className="flex-row justify-between">
            <View className="items-center flex-1">
              <Text className="text-3xl font-bold text-green-700">
                {totalEntries}
              </Text>
              <Text className="text-gray-500">Entries</Text>
            </View>

            <View className="items-center flex-1">
              <Text className="text-3xl">🌿</Text>
              <Text className="text-2xl font-bold text-green-700"></Text>
              <Text className="text-gray-500">Nature</Text>
            </View>

            <View className="items-center flex-1">
              <Text className="text-3xl">😊</Text>
              <Text className="text-2xl font-bold text-green-700">
                {happyDays}
              </Text>
              <Text className="text-gray-500">Happy</Text>
            </View>
          </View>
        </View>

        <Text className="text-2xl font-bold text-gray-800 mt-8 mx-5">
          Account Settings
        </Text>

        {/* SETTINGS */}
        <View className="bg-white mx-5 mt-5 rounded-3xl overflow-hidden">
          {/* EDIT PROFILE */}
          <TouchableOpacity
            onPress={() => router.push("/editProfile")}
            className="flex-row justify-between items-center p-5 border-b border-gray-100"
          >
            <View className="flex-row items-center">
              <Ionicons name="person-outline" size={24} color="#2E7D32" />
              <Text className="ml-4 text-lg font-semibold">Edit Profile</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="gray" />
          </TouchableOpacity>

          {/* CHANGE PASSWORD */}
          <TouchableOpacity
            onPress={() => router.push("/changePassword")}
            className="flex-row justify-between items-center p-5 border-b border-gray-100"
          >
            <View className="flex-row items-center">
              <MaterialIcons name="lock-outline" size={24} color="#2E7D32" />
              <Text className="ml-4 text-lg font-semibold">Change Password</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="gray" />
          </TouchableOpacity>

          {/* DARK MODE */}
          <View className="flex-row justify-between items-center p-5">
            <View className="flex-row items-center">
              <Ionicons name="moon-outline" size={24} color="#2E7D32" />
              <Text className="ml-4 text-lg font-semibold">Dark Mode</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={(value) => {
                setDarkMode(value);
              }}
              thumbColor={darkMode ? "#2E7D32" : "#ddd"}
            />
          </View>
        </View>

        {/* APP INFO */}
        <View className="bg-white rounded-3xl mx-5 mt-6 p-5">
          <Text className="text-xl font-bold text-green-700 mb-3">EcoSnap</Text>
          <Text className="text-gray-600 leading-6">
            Keep your nature memories safe, explore beautiful places, complete
            projects and let AI help you build an amazing digital nature
            journal.
          </Text>
        </View>

        {/* LOGOUT */}
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-500 mx-5 mt-8 rounded-2xl py-4 items-center"
        >
          <View className="flex-row items-center">
            <Ionicons name="log-out-outline" size={22} color="white" />
            <Text className="text-white text-lg font-bold ml-2">Logout</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Profile;