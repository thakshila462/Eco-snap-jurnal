import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { useAI } from "@/context/AIContext";

const { height } = Dimensions.get("window");

const AI = () => {
  const { response, loading, askAI } = useAI();
  const [prompt, setPrompt] = useState("");

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    askAI(
      `
You are EcoSnap AI.

Answer only about:
- nature
- plants
- wildlife
- environment
- eco projects

User question:
${prompt}

Give a simple friendly answer.
`
    );
  };

  const quickAsk = (text: string) => {
    setPrompt(text);
    askAI(
      `
You are EcoSnap AI assistant.

${text}

Explain simply.
`
    );
  };

  return (
    // 🎨 Custom Botanical Light Background
    <View className="flex-1 bg-[#F1F9D4]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* HEADER - Premium Soft Matte Forest Green */}
        <View
          className="bg-[#100b0b] justify-end px-6 pb-10 shadow-sm"
          style={{
            height: height * 0.28,
            borderBottomLeftRadius: 40,
            borderBottomRightRadius: 40,
          }}
        >
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-white/70 font-extrabold text-xs uppercase tracking-widest">
                Smart Nature Assistant
              </Text>
              <Text className="text-3xl font-black text-white mt-1 tracking-tight">
                EcoSnap AI 🤖
              </Text>
            </View>
            <View className="bg-white/10 p-3 rounded-3xl">
              <MaterialCommunityIcons name="robot-happy-outline" size={45} color="white" />
            </View>
          </View>
        </View>

        {/* ASK AI CARD - Ultra Curved & Comfortable Layout */}
        <View className="mx-5 -mt-8 bg-white rounded-[32px] p-6 border border-stone-200/30 shadow-sm">
          <Text className="text-xl font-black text-[#6bd689] tracking-tight">Ask Nature AI</Text>
          <Text className="text-stone-400 font-semibold text-sm mt-1">
            Ask about plants, animals and environment.
          </Text>

          <TextInput
            value={prompt}
            onChangeText={setPrompt}
            multiline
            placeholder="Example: How to grow roses?"
            placeholderTextColor="#A3A3A3"
            textAlignVertical="top"
            className="bg-stone-50 rounded-2xl p-4 mt-5 h-32 font-semibold text-base text-[#2E4735] border border-stone-100"
          />

          <TouchableOpacity
            onPress={handleGenerate}
            activeOpacity={0.85}
            className="bg-[#2ed558] rounded-2xl py-4 mt-5 items-center shadow-sm"
          >
            <Text className="text-white font-black text-base tracking-wide">Generate AI</Text>
          </TouchableOpacity>
        </View>

        {/* QUICK FEATURES */}
        <Text className="text-2xl font-black mx-6 mt-8 text-[#2E4735] tracking-tight">
          AI Features
        </Text>

        <TouchableOpacity
          onPress={() => quickAsk("Give me plant care tips")}
          activeOpacity={0.9}
          className="bg-white mx-5 mt-4 rounded-[28px] p-5 border border-stone-200/30 shadow-sm"
        >
          <Text className="text-lg font-black text-[#2E4735]">🌱 Plant Care Assistant</Text>
          <Text className="text-stone-400 font-semibold text-sm mt-1">
            Get plant growing advice.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => quickAsk("Suggest an eco friendly project for me")}
          activeOpacity={0.9}
          className="bg-white mx-5 mt-3 rounded-[28px] p-5 border border-stone-200/30 shadow-sm"
        >
          <Text className="text-lg font-black text-[#2E4735]">🌍 Eco Project Ideas</Text>
          <Text className="text-stone-400 font-semibold text-sm mt-1">
            Get nature project suggestions.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => quickAsk("Write a nature journal entry")}
          activeOpacity={0.9}
          className="bg-white mx-5 mt-3 rounded-[28px] p-5 border border-stone-200/30 shadow-sm"
        >
          <Text className="text-lg font-black text-[#2E4735]">📖 AI Journal Writer</Text>
          <Text className="text-stone-400 font-semibold text-sm mt-1">
            Create beautiful journal content.
          </Text>
        </TouchableOpacity>

        {/* RESPONSE - Highlighted with Pastel Tint */}
        <Text className="text-2xl font-black mx-6 mt-8 text-[#2E4735] tracking-tight">
          AI Response
        </Text>

        <View className="bg-[#E2F3D4] rounded-[32px] mx-5 mt-4 p-6 border border-[#A4DE82]/20 shadow-sm">
          {loading ? (
            <ActivityIndicator color="#3A5F43" size="small" className="py-2" />
          ) : (
            <Text className="text-[#2E4735] font-semibold text-base leading-6">
              {response || "AI response will appear here..."}
            </Text>
          )}
        </View>
      </ScrollView>

      {/* FLOATING ACTION BUTTON - Styled for Theme Matching */}
      <TouchableOpacity 
        activeOpacity={0.85}
        className="absolute bottom-8 right-6 bg-[#3A5F43] w-16 h-16 rounded-full justify-center items-center shadow-lg shadow-[#3A5F43]/30"
      >
        <Ionicons name="sparkles" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default AI;