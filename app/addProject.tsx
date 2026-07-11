import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { addProject } from "@/service/projectService";

const categories = [
  { name: "Plant", icon: "🌱" },
  { name: "Photography", icon: "📷" },
  { name: "Travel", icon: "🗺️" },
  { name: "Wildlife", icon: "🐦" },
];

const AddProject = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [target, setTarget] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim() || !description.trim() || !target.trim() || !category) {
      Alert.alert("Missing Details", "Please complete all fields");
      return;
    }

    try {
      setLoading(true);
      await addProject({
        title,
        description,
        category,
        progress: 0,
        total: Number(target),
        icon:
          category === "Plant"
            ? "flower"
            : category === "Photography"
            ? "camera"
            : category === "Travel"
            ? "map-marker"
            : "bird",
        color: "#2E7D32",
      });

      Alert.alert("Success 🌿", "Project created successfully");
      router.back();
    } catch (error) {
      console.log("ADD PROJECT ERROR", error);
      Alert.alert("Error", "Project creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7FAF7]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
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
            Add Project
          </Text>
        </View>

        {/* HERO CARD */}
        <View className="bg-[#D8F0D0] rounded-3xl p-6 items-center">
          <MaterialCommunityIcons name="leaf-circle" size={70} color="#2E4735" />
          <Text className="text-[#2E4735] text-xl font-black mt-3">
            Create Nature Goal
          </Text>
          <Text className="text-[#4D6B59] text-center mt-2">
            Track your environmental activities and achievements
          </Text>
        </View>

        {/* FORM CONTAINER */}
        <View className="bg-white rounded-3xl p-6 mt-7">
          <Text className="text-gray-500 mb-2">Project Name</Text>
          <View className="bg-[#F5F8F3] rounded-2xl px-4 flex-row items-center">
            <Ionicons name="leaf-outline" size={22} color="#2E4735" />
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Example: Plant 10 Trees"
              placeholderTextColor="#999"
              className="flex-1 ml-3 h-14"
            />
          </View>

          <Text className="text-gray-500 mt-6 mb-2">Description</Text>
          <View className="bg-[#F5F8F3] rounded-2xl px-4">
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Describe your project"
              placeholderTextColor="#999"
              multiline
              className="h-28"
            />
          </View>

          <Text className="text-gray-500 mt-6 mb-3">Choose Category</Text>
          <View className="flex-row flex-wrap justify-between">
            {categories.map((item) => (
              <TouchableOpacity
                key={item.name}
                onPress={() => setCategory(item.name)}
                className={`w-[48%] p-4 rounded-2xl mb-4 items-center ${
                  category === item.name ? "bg-[#D8F0D0]" : "bg-[#F5F8F3]"
                }`}
              >
                <Text className="text-3xl">
                  {item.icon}
                </Text>
                <Text className="font-bold text-[#2E4735] mt-2">
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text className="text-gray-500 mt-3 mb-2">Target Amount</Text>
          <View className="bg-[#F5F8F3] rounded-2xl px-4 flex-row items-center">
            <Ionicons name="flag-outline" size={22} color="#2E4735" />
            <TextInput
              value={target}
              onChangeText={setTarget}
              placeholder="Example: 30"
              keyboardType="numeric"
              placeholderTextColor="#999"
              className="flex-1 ml-3 h-14"
            />
          </View>
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          onPress={handleCreate}
          disabled={loading}
          className="bg-[#2E4735] rounded-3xl mt-8 py-5 items-center"
        >
          <View className="flex-row items-center">
            <Ionicons name="checkmark-circle-outline" size={24} color="white" />
            <Text className="text-white text-lg font-black ml-2">
              {loading ? "Creating..." : "Create Project"}
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddProject;