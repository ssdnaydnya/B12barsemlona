declare module "@react-navigation/core" {
  export function useNavigation<T = any>(): T;
}

declare module "expo-notifications" {
  export const setNotificationHandler: any;
  export const getPermissionsAsync: any;
  export const requestPermissionsAsync: any;
  export const getExpoPushTokenAsync: any;
  export const scheduleNotificationAsync: any;
}

declare module "firebase/auth" {
  export const getAuth: any;
  export const createUserWithEmailAndPassword: any;
  export const signInWithEmailAndPassword: any;
  export const signInWithCredential: any;
  export const GoogleAuthProvider: any;
  export const OAuthProvider: any;
}

declare module "firebase/firestore" {
  export const getFirestore: any;
  export const addDoc: any;
  export const collection: any;
  export const doc: any;
  export const getDocs: any;
  export const orderBy: any;
  export const query: any;
  export const serverTimestamp: any;
  export const setDoc: any;
  export const updateDoc: any;
  export const where: any;
}
