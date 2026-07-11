// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

//@ts-ignore
import{ initializeAuth ,getReactNativePersistence} from "firebase/auth";
import{getFirestore}from "firebase/firestore"

import AsyncStorage from "@react-native-async-storage/async-storage"

// AsyncStorage.setItem("key", "value")
// AsyncStorage.getItem("key")
// await AsyncStorage.getItem("key")



// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDjZeaSs8lcRBekyJsJtE87BFSNnJqUUb4",
  authDomain: "todo-list-rn-51726.firebaseapp.com",
  projectId: "todo-list-rn-51726",
  storageBucket: "todo-list-rn-51726.firebasestorage.app",
  messagingSenderId: "341153545660",
  appId: "1:341153545660:web:6a3405486900eba4cabfb9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db =getFirestore(app)

export const auth =initializeAuth(app,{
    persistence: getReactNativePersistence(AsyncStorage)
})