import React, { createContext, useContext, useState, ReactNode } from "react";
import { askGemini } from "@/service/aiService";

interface AIContextType {
  response: string;
  loading: boolean;
  askAI: (prompt: string) => Promise<void>;
  clearResponse: () => void;
}

export const AIContext = createContext<AIContextType>({} as AIContextType);

export const AIProvider = ({ children }: { children: ReactNode }) => {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async (prompt: string) => {
    try {
      setLoading(true);
      setResponse("🤖 AI is thinking...");

      const result = await askGemini(prompt);
      setResponse(result);
    } catch (error) {
      console.log(error);
      setResponse("Sorry, AI response failed.");
    } finally {
      setLoading(false);
    }
  };

  const clearResponse = () => {
    setResponse("");
  };

  return (
    <AIContext.Provider
      value={{
        response,
        loading,
        askAI,
        clearResponse,
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => {
  return useContext(AIContext);
};