import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { auth } from "@/service/firebase";
import { updateProfile } from "firebase/auth";
import * as ImagePicker from "expo-image-picker";

const EditProfile = () => {
  const user = auth.currentUser;
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.displayName || "");
      setPhoto(user.photoURL || "");
    }
  }, []);

  const getInitial = () => {
    if (name) {
      return name.charAt(0).toUpperCase();
    }
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return "U";
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Required", "Please allow gallery permission");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Name Required", "Please enter your name");
      return;
    }

    try {
      setLoading(true);
      await updateProfile(user!, {
        displayName: name,
        photoURL: photo || null,
      });

      await user?.reload();
      Alert.alert("Success 🌿", "Profile updated successfully");
      router.back();
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7FAF7]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20 }}
      >
        {/* HEADER */}
        <View className="flex-row items-center mt-5 mb-8">
          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-white p-3 rounded-full"
          >
            <Ionicons name="arrow-back" size={24} color="#2E4735" />
          </TouchableOpacity>
          <Text className="text-3xl font-black text-[#2E4735] ml-5">
            Edit Profile
          </Text>
        </View>

        {/* PROFILE IMAGE */}
        <View className="items-center">
          {photo ? (
            <Image
              source={{ uri: photo }}
              className="w-32 h-32 rounded-full border-4 border--[#D8F0D0]"
            />
          ) : (
            <View className="w-32 h-32 rounded-full bg-[#D8F0D0] justify-center items-center">
              <Text className="text-5xl font-black text-[#2E4735]">
                {getInitial()}
              </Text>
            </View>
          )}

          <TouchableOpacity
            onPress={pickImage}
            className="bg-[#2E4735] px-6 py-3 rounded-full mt-4"
          >
            <Text className="text-white font-bold">Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* FORM */}
        <View className="bg-white rounded-3xl p-6 mt-10">
          <Text className="text-gray-500 mb-2">Full Name</Text>
          <View className="flex-row items-center bg-[#F5F8F3] rounded-2xl px-4">
            <Ionicons name="person-outline" size={22} color="#2E4735" />
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              className="flex-1 ml-3 h-14"
              placeholderTextColor="#999"
            />
          </View>

          <Text className="text-gray-500 mt-6 mb-2">Email Address</Text>
          <View className="flex-row items-center bg-gray-100 rounded-2xl px-4 h-14">
            <Ionicons name="mail-outline" size={22} color="#888" />
            <Text className="flex-1 ml-3 text-gray-500">
              {user?.email}
            </Text>
          </View>

          <Text className="text-gray-500 mt-6 mb-2">Profile Image</Text>
          <View className="flex-row items-center bg-[#F5F8F3] rounded-2xl px-4 h-14">
            <Ionicons name="image-outline" size={22} color="#2E4735" />
            <Text className="flex-1 ml-3 text-gray-500" numberOfLines={1}>
              {photo ? "Image selected" : "No image selected"}
            </Text>
          </View>
        </View>

        {/* SAVE BUTTON */}
        <TouchableOpacity
          onPress={handleSave}
          disabled={loading}
          className="bg-[#2E4735] rounded-3xl mt-8 py-5 items-center"
        >
          <Text className="text-white text-lg font-black">
            {loading ? "Saving..." : "Save Changes"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditProfile;