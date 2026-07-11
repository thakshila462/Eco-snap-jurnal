import React from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Slot } from "expo-router";
import { LoaderProvider } from "@/context/LoaderContext";
import { AuthProvider } from "@/context/AuthContext";
import { HomeProvider } from "@/context/HomeContext";
import { ProjectProvider } from "@/context/ProjectContext";
import { AIProvider } from "@/context/AIContext";

const RootLayout = () => {
  const insets = useSafeAreaInsets();

  return (
    <LoaderProvider>
      <AuthProvider>
        <HomeProvider>
          <ProjectProvider>
            <AIProvider>
              <View
                className="flex-1"
                style={{
                  marginTop: insets.top,
                }}
              >
                <Slot />
              </View>
            </AIProvider>
          </ProjectProvider>
        </HomeProvider>
      </AuthProvider>
    </LoaderProvider>
  );
};

export default RootLayout;