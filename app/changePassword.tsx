import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { auth } from "@/service/firebase";
import { updatePassword } from "firebase/auth";

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) {
      Alert.alert("Required", "Please fill all fields");
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert(
        "Weak Password",
        "Password must contain at least 6 characters"
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Password Error", "Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const user = auth.currentUser;

      if (!user) {
        Alert.alert("Error", "User not logged in");
        return;
      }

      await updatePassword(user, newPassword);
      Alert.alert("Success 🌿", "Password changed successfully");
      router.back();
    } catch (error: any) {
      console.log(error);

      if (error.code === "auth/requires-recent-login") {
        Alert.alert(
          "Security Check",
          "Please logout and login again before changing password"
        );
      } else {
        Alert.alert("Error", "Password change failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7FAF7]">
      <ScrollView
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View className="flex-row items-center mt-5 mb-10">
          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-white p-3 rounded-full"
          >
            <Ionicons name="arrow-back" size={24} color="#2E4735" />
          </TouchableOpacity>
          <Text className="text-3xl font-black text-[#2E4735] ml-5">
            Change Password
          </Text>
        </View>

        {/* CARD */}
        <View className="bg-white rounded-3xl p-6">
          <Text className="text-xl font-bold text-[#2E4735] mb-6">
            Update your password 🔐
          </Text>

          {/* OLD PASSWORD */}
          <Text className="text-gray-500 mb-2">Current Password</Text>
          <View className="flex-row items-center bg-[#F5F8F3] rounded-2xl px-4">
            <Ionicons name="lock-closed-outline" size={22} color="#2E4735" />
            <TextInput
              value={oldPassword}
              onChangeText={setOldPassword}
              secureTextEntry
              placeholder="Current password"
              placeholderTextColor="#999"
              className="flex-1 ml-3 h-14"
            />
          </View>

          {/* NEW PASSWORD */}
          <Text className="text-gray-500 mt-6 mb-2">New Password</Text>
          <View className="flex-row items-center bg-[#F5F8F3] rounded-2xl px-4">
            <Ionicons name="key-outline" size={22} color="#2E4735" />
            <TextInput
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
              placeholder="New password"
              placeholderTextColor="#999"
              className="flex-1 ml-3 h-14"
            />
          </View>

          {/* CONFIRM PASSWORD */}
          <Text className="text-gray-500 mt-6 mb-2">Confirm Password</Text>
          <View className="flex-row items-center bg-[#F5F8F3] rounded-2xl px-4">
            <Ionicons name="shield-checkmark-outline" size={22} color="#2E4735" />
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              placeholder="Confirm password"
              placeholderTextColor="#999"
              className="flex-1 ml-3 h-14"
            />
          </View>
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          onPress={handleChangePassword}
          disabled={loading}
          className="bg-[#2E4735] rounded-3xl mt-8 py-5 items-center"
        >
          <Text className="text-white text-lg font-black">
            {loading ? "Updating..." : "Change Password"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChangePassword;