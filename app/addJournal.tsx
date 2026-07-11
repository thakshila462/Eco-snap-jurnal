import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/service/firebase";
import { HomeContext } from "@/context/HomeContext";

const moods = [
  "😊 Happy",
  "🍃 Calm",
  "🌿 Peaceful",
  "🌧 Relaxed",
  "🌞 Energetic",
];

const AddJournal = () => {
  const { refresh } = useContext(HomeContext);

  const [image, setImage] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [mood, setMood] = useState("");
  const [loading, setLoading] = useState(false);

  // PICK IMAGE (Logic Untouched)
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Required", "Allow gallery permission");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // SAVE JOURNAL (Logic Untouched)
  const saveJournal = async () => {
    if (!title.trim()) {
      Alert.alert("Validation", "Enter journal title");
      return;
    }
    if (!description.trim()) {
      Alert.alert("Validation", "Enter description");
      return;
    }
    if (!location.trim()) {
      Alert.alert("Validation", "Enter location");
      return;
    }
    if (!mood) {
      Alert.alert("Validation", "Select mood");
      return;
    }

    const user = auth.currentUser;
    if (!user) {
      Alert.alert("Error", "User not logged in");
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "journals"), {
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        mood,
        image: image || "https://picsum.photos/500/300",
        userId: user.uid,
        createdAt: serverTimestamp(),
      });

      // Refresh Home Data
      await refresh();

      Alert.alert("Success 🌿", "Journal added successfully", [
        {
          text: "OK",
          onPress: () => router.replace("/"),
        },
      ]);
    } catch (error: any) {
      console.log("SAVE ERROR:", error);
      Alert.alert("Firebase Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    // 🎨 Styled with Custom Botanical Light Background
    <SafeAreaView className="flex-1 bg-[#F1F9D4]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 24,
          paddingBottom: 40,
        }}
      >
        {/* HEADER - Increased typography sizes */}
        <View className="flex-row items-center mb-8 justify-between">
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.8}
            className="bg-white p-4 rounded-full border border-stone-200/40 shadow-sm"
          >
            <Ionicons name="arrow-back" size={24} color="#2E4735" />
          </TouchableOpacity>

          <View className="items-end">
            <Text className="text-[#3A5F43]/70 font-extrabold text-sm uppercase tracking-widest mb-1">
              Create New
            </Text>
            <Text className="text-3xl font-black text-[#2E4735] tracking-tight">
              Journal Entry
            </Text>
          </View>
        </View>

        {/* IMAGE PICKER - Taller box with bolder text sizes */}
        <TouchableOpacity
          onPress={pickImage}
          activeOpacity={0.85}
          className="bg-white rounded-[32px] h-60 justify-center items-center overflow-hidden mb-6 border border-stone-200/30 shadow-sm"
        >
          {image ? (
            <Image source={{ uri: image }} className="w-full h-full" />
          ) : (
            <View className="items-center p-6">
              <View className="w-16 h-16 bg-[#3A5F43]/10 rounded-full justify-center items-center mb-3">
                <MaterialCommunityIcons
                  name="camera-plus-outline"
                  size={32}
                  color="#3A5F43"
                />
              </View>
              <Text className="text-[#2E4735] font-black text-lg">
                Add Nature Photo
              </Text>
              <Text className="text-stone-400 font-semibold text-sm mt-1">
                Snap or upload from gallery
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* FORM CARD - Larger Fonts & Increased Input Padding */}
        <View className="bg-white rounded-[32px] p-6 border border-stone-200/30 shadow-sm">
          <Text className="text-xl font-black text-[#2E4735] mb-5 tracking-tight">
            🌿 Journal Details
          </Text>

          {/* Title Input - Font Size 16px (text-base) */}
          <TextInput
            placeholder="Journal title"
            placeholderTextColor="#A3A3A3"
            value={title}
            onChangeText={setTitle}
            className="bg-stone-50 border border-stone-100 rounded-2xl p-5 mb-4 text-[#2E4735] font-semibold text-base"
          />

          {/* Description Input - Font Size 16px (text-base) */}
          <TextInput
            placeholder="Describe your experience..."
            placeholderTextColor="#A3A3A3"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
            className="bg-stone-50 border border-stone-100 rounded-2xl p-5 h-40 mb-4 text-[#2E4735] font-semibold text-base"
          />

          {/* Location Input - Font Size 16px */}
          <View className="flex-row items-center bg-stone-50 border border-stone-100 rounded-2xl px-4 mb-6">
            <Ionicons name="location-outline" size={22} color="#3A5F43" className="ml-1" />
            <TextInput
              placeholder="Where was this?"
              placeholderTextColor="#A3A3A3"
              value={location}
              onChangeText={setLocation}
              className="flex-1 p-5 text-[#2E4735] font-semibold text-base ml-1"
            />
          </View>

          {/* Mood Selection Section - Bolder & Larger */}
          <Text className="font-black text-base text-[#2E4735] mb-4 tracking-tight">
            How do you feel?
          </Text>

          {/* Mood Pill Badges - Scaled up sizes for text and padding */}
          <View className="flex-row flex-wrap">
            {moods.map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setMood(item)}
                activeOpacity={0.8}
                className={`px-5 py-3.5 rounded-full mr-2.5 mb-3 border ${
                  mood === item
                    ? "bg-[#3A5F43] border-[#3A5F43]"
                    : "bg-[#3A5F43]/5 border-transparent"
                }`}
              >
                <Text
                  className={`text-sm font-extrabold ${
                    mood === item ? "text-white" : "text-[#3A5F43]"
                  }`}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* SAVE BUTTON - Bold, Prominent and Large */}
        <TouchableOpacity
          onPress={saveJournal}
          disabled={loading}
          activeOpacity={0.85}
          className="bg-[#3A5F43] rounded-full py-5 mt-6 items-center shadow-md shadow-[#3A5F43]/20"
        >
          {loading ? (
            <ActivityIndicator color="white" size="small" />
          ) : (
            <View className="flex-row items-center">
              <Ionicons name="save-outline" size={22} color="white" />
              <Text className="text-white font-black text-lg tracking-wider ml-2">
                Save Journal Entry
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddJournal;