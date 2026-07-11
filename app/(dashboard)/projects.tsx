import React, { useContext, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ProjectContext } from "@/context/ProjectContext";

const { height } = Dimensions.get("window");

const Projects = () => {
  const { projects, loading, completeProject } = useContext(ProjectContext);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const calculateOverallProgress = () => {
    if (projects.length === 0) {
      return 0;
    }

    let completed = 0;
    let total = 0;

    projects.forEach((item: any) => {
      completed += item.progress || 0;
      total += item.total || 0;
    });

    if (total === 0) {
      return 0;
    }

    return Math.round((completed / total) * 100);
  };

  const overallProgress = calculateOverallProgress();

  if (loading) {
    return (
      <View className="flex-1 bg-[#F7FAF7] justify-center items-center">
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#F7FAF7]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* HEADER */}
        <View
          className="bg-green-700 justify-end px-6 pb-8"
          style={{
            height: height * 0.28,
            borderBottomLeftRadius: 35,
            borderBottomRightRadius: 35,
          }}
        >
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-green-100">My Nature Goals</Text>
              <Text className="text-3xl font-bold text-white mt-2">
                Eco Projects 🌿
              </Text>
            </View>
            <MaterialCommunityIcons
              name="clipboard-check-outline"
              size={50}
              color="white"
            />
          </View>
        </View>

        {/* OVERALL PROGRESS */}
        <View className="mx-5 -mt-8 bg-white rounded-3xl p-6">
          <Text className="text-gray-500">Overall Progress</Text>
          <Text className="text-4xl font-bold text-green-700 mt-2">
            {overallProgress}%
          </Text>
          <View className="bg-gray-200 h-3 rounded-full mt-5 overflow-hidden">
            <View
              className="bg-green-700 h-3 rounded-full"
              style={{ width: `${overallProgress}%` }}
            />
          </View>
          <Text className="text-gray-500 mt-3">
            You're doing great! Keep exploring nature.
          </Text>
        </View>

        {/* ACTIVE PROJECTS */}
        <Text className="text-2xl font-bold text-gray-800 mt-8 mx-5">
          Active Projects
        </Text>

        {projects.length === 0 ? (
          <View className="items-center mt-10">
            <MaterialCommunityIcons
              name="folder-open-outline"
              size={60}
              color="#aaa"
            />
            <Text className="text-gray-500 mt-3">No projects found</Text>
          </View>
        ) : (
          projects.map((item: any) => {
            const percentage =
              ((item.progress || 0) / (item.total || 1)) * 100;

            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => setSelectedProject(item)}
                className={`bg-white rounded-3xl mx-5 mt-5 p-5 ${
                  selectedProject?.id === item.id
                    ? "border-2 border-green-700"
                    : ""
                }`}
              >
                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center flex-1">
                    <View
                      className="w-14 h-14 rounded-2xl justify-center items-center"
                      style={{
                        backgroundColor: (item.color || "#2E7D32") + "20",
                      }}
                    >
                      <MaterialCommunityIcons
                        name={item.icon || "leaf"}
                        size={30}
                        color={item.color || "#2E7D32"}
                      />
                    </View>

                    <View className="ml-4 flex-1">
                      <Text className="text-lg font-bold text-gray-800">
                        {item.title}
                      </Text>
                      <Text className="text-gray-500 mt-1">
                        {item.description}
                      </Text>
                      <Text className="text-green-700 mt-2 font-bold">
                        {item.progress || 0} / {item.total || 0}
                      </Text>
                      <View className="bg-gray-200 rounded-full h-2 mt-3 overflow-hidden">
                        <View
                          className="bg-green-700 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </View>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={22} color="gray" />
                </View>
              </TouchableOpacity>
            );
          })
        )}

        {/* TODAY GOAL */}
        <View className="bg-white rounded-3xl mx-5 mt-8 p-6">
          <Text className="text-xl font-bold text-green-700">
            🌱 Today's Goal
          </Text>
          <Text className="text-gray-500 mt-2">
            Complete your selected nature project.
          </Text>
          <TouchableOpacity
            onPress={() => {
              if (selectedProject) {
                completeProject(
                  selectedProject.id,
                  (selectedProject.progress || 0) + 1
                );
                setSelectedProject(null);
              } else {
                alert("Please select a project first");
              }
            }}
            className="bg-green-700 rounded-2xl py-4 mt-6 items-center"
          >
            <Text className="text-white text-lg font-bold">
              Mark as Completed
            </Text>
          </TouchableOpacity>
        </View>

        {/* ACHIEVEMENT */}
        <View className="bg-white rounded-3xl mx-5 mt-6 p-6">
          <View className="flex-row items-center">
            <Ionicons name="trophy" size={34} color="#F59E0B" />
            <View className="ml-4">
              <Text className="text-xl font-bold">Next Badge</Text>
              <Text className="text-gray-500 mt-1">Nature Explorer 🏅</Text>
            </View>
          </View>
          <Text className="text-gray-600 mt-4">
            Complete 30 journal entries to unlock your next achievement badge.
          </Text>
        </View>
      </ScrollView>

      {/* ADD PROJECT BUTTON */}
      <TouchableOpacity
        onPress={() => router.push("/addProject")}
        className="absolute bottom-8 right-6 bg-green-700 w-16 h-16 rounded-full justify-center items-center shadow-lg"
      >
        <Ionicons name="add" size={34} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Projects;