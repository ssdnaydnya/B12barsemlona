import Constants from "expo-constants";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const extra = Constants.expoConfig?.extra ?? {};

const firebaseConfig = {
  apiKey: extra.firebaseApiKey ?? "COLOQUE_SUA_FIREBASE_API_KEY",
  authDomain: extra.firebaseAuthDomain ?? "b12-barsenlona.firebaseapp.com",
  projectId: extra.firebaseProjectId ?? "b12-barsenlona",
  storageBucket: extra.firebaseStorageBucket ?? "b12-barsenlona.appspot.com",
  messagingSenderId: extra.firebaseMessagingSenderId ?? "000000000000",
  appId: extra.firebaseAppId ?? "1:000000000000:web:b12-barsenlona"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
