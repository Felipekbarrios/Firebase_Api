import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyDwX1GP3-hxCbDLSZ3ZkzRl0Rt07xvIei8",
  authDomain: "app-login-senha-88792.firebaseapp.com",
  projectId: "app-login-senha-88792",
  storageBucket: "app-login-senha-88792.appspot.com",
  messagingSenderId: "942763412886",
  appId: "1:942763412886:web:02d431ef1d43524a85a1b7",
  measurementId: "G-27TC8F9QQ3"
};

const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { auth };
