import { 
  View, 
  Text, 
  Alert, 
  TouchableWithoutFeedback, 
  Keyboard, 
  TextInput, 
  TouchableOpacity, 
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ImageBackground
} from "react-native"
import React, { useState } from "react"
import { register } from "@/service/authService"
import { router } from "expo-router"

const { height } = Dimensions.get("window")

const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [conPassword, setConPassword] = useState("")

  const handleRegister = async () => {
    if (!name || !email || !password || !conPassword) {
      Alert.alert("Oops!", "Please fill all fields... 🌿")
      return
    }
    if (password !== conPassword) {
      Alert.alert("Error", "Passwords do not match... 🐾")
      return
    }
    try {
      await register(name, email, password, "user")
      Alert.alert("Success 🎉", "Account created successfully!")
      router.replace("/login")
    } catch (err) {
      console.error(err)
      Alert.alert("Registration Failed", "Something went wrong. Please try again!")
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View className="flex-1 bg-[#F1F9D4]">
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "padding"} 
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : -40}
          className="flex-1"
        >
          <ScrollView 
            contentContainerStyle={{ flexGrow: 1 }} 
            bounces={true}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            
            {/* 1. Top Section - Compact Blurred Wallpaper Header (Matching Login) */}
            <ImageBackground
              source={require("../../assets/images/wall1.jpeg")} 
              className="justify-end items-center overflow-hidden"
              style={{ height: height * 0.30, borderBottomLeftRadius: 50, borderBottomRightRadius: 50 }} 
              blurRadius={6} 
              imageStyle={{ opacity: 0.9 }}
              resizeMode="cover"
            >
              {/* Soft Transparent Tint Overlays */}
              <View className="absolute inset-0 bg-white/10 bg-[#2E4735]/10" />     

              <View className="items-center z-10 pb-8">
                {/* 🌿 Nature Mascot Bubble */}
                <View className="w-20 h-20 bg-white/95 rounded-full justify-center items-center mb-2 border border-white/50 shadow-sm">
                  <Text className="text-3xl text-[#3A5F43]">🌿</Text> 
                </View>
                
                {/* Header Title */}
                <View className="flex-row items-center justify-center">
                  <Text className="text-[#2E4735] text-2xl font-black tracking-wide">
                    Join Us!
                  </Text>
                  <Text className="text-xl ml-1">🌱</Text>
                </View>
              </View>
            </ImageBackground>

            {/* 2. Bottom Section - Centered Badge & Clean Form */}
            <View className="flex-1 px-8 pt-8 justify-between pb-10">
              <View>
                
                {/* EcoSnap Journal Centered Badge */}
                <View className="flex-row justify-center mb-6">
                  <View className="bg-[#3A5F43]/10 px-5 py-1.5 rounded-full border border-[#3A5F43]/15">
                    <Text className="text-[#3A5F43] font-black text-[11px] tracking-widest uppercase">
                      🍃 EcoSnap Journal
                    </Text>
                  </View>
                </View>

                {/* Create Account Header */}
                <Text className="text-2xl font-black text-[#2E4735] mb-6 tracking-tight text-center">
                  Create Account
                </Text>

                {/* Form Fields Container */}
                <View className="mt-2">
                  {/* Full Name Input */}
                  <Text className="text-xs font-bold text-[#3A5F43]/60 uppercase tracking-widest mb-2 ml-4">
                    Full Name
                  </Text>
                  <View className="mb-4">
                    <TextInput
                      placeholder="Enter your name"
                      placeholderTextColor="#A3A3A3"
                      className="bg-white border border-stone-200/40 p-4 rounded-full text-[#2E4735] font-semibold text-base px-6 focus:border-[#A4DE82]"
                      value={name}
                      onChangeText={setName}
                    />
                  </View>

                  {/* Email Input */}
                  <Text className="text-xs font-bold text-[#3A5F43]/60 uppercase tracking-widest mb-2 ml-4">
                    Email Address
                  </Text>
                  <View className="mb-4">
                    <TextInput
                      placeholder="Enter your email"
                      placeholderTextColor="#A3A3A3"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      className="bg-white border border-stone-200/40 p-4 rounded-full text-[#2E4735] font-semibold text-base px-6 focus:border-[#A4DE82]"
                      value={email}
                      onChangeText={setEmail}
                    />
                  </View>

                  {/* Password Input */}
                  <Text className="text-xs font-bold text-[#3A5F43]/60 uppercase tracking-widest mb-2 ml-4">
                    Password
                  </Text>
                  <View className="mb-4">
                    <TextInput
                      placeholder="Create a password"
                      placeholderTextColor="#A3A3A3"
                      secureTextEntry
                      autoCapitalize="none"
                      className="bg-white border border-stone-200/40 p-4 rounded-full text-[#2E4735] font-semibold text-base px-6 focus:border-[#A4DE82]"
                      value={password}
                      onChangeText={setPassword}
                    />
                  </View>

                  {/* Confirm Password Input */}
                  <Text className="text-xs font-bold text-[#3A5F43]/60 uppercase tracking-widest mb-2 ml-4">
                    Confirm Password
                  </Text>
                  <View className="mb-6">
                    <TextInput
                      placeholder="Confirm your password"
                      placeholderTextColor="#A3A3A3"
                      secureTextEntry
                      autoCapitalize="none"
                      className="bg-white border border-stone-200/40 p-4 rounded-full text-[#2E4735] font-semibold text-base px-6 focus:border-[#A4DE82]"
                      value={conPassword}
                      onChangeText={setConPassword}
                    />
                  </View>
                </View>

                {/* Flat Elegant Register Button */}
                <TouchableOpacity
                  activeOpacity={0.85}
                  className="bg-[#A4DE82] py-4 rounded-full flex-row justify-center items-center shadow-sm shadow-[#A4DE82]/20 mt-2"
                  onPress={handleRegister}
                >
                  <Text className="text-base mr-1.5">🌿</Text>
                  <Text className="text-[#2E4735] text-base font-extrabold text-center tracking-wider">
                    Register
                  </Text>
                  <Text className="text-base ml-1.5">🌿</Text>
                </TouchableOpacity>

                {/* Footer Login Link */}
                <View className="flex-row justify-center items-center mt-6">
                  <Text className="text-stone-400 font-semibold text-sm">Already have an account? </Text>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => {
                      router.back()
                    }}
                  >
                    <Text className="text-[#3A5F43] font-black text-sm border-b-2 border-[#3A5F43]">
                      Login
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  )
}

export default Register