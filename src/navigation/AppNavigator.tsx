import { Ionicons } from "@expo/vector-icons";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { Alert } from "react-native";

import { theme } from "../theme";
import { useAuth } from "../state/AuthContext";
import { FinesScreen } from "../screens/FinesScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { LancesScreen } from "../screens/LancesScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { ProfileSearchScreen } from "../screens/ProfileSearchScreen";
import { RankingPlayersScreen } from "../screens/RankingPlayersScreen";
import { RegistrationScreen } from "../screens/RegistrationScreen";

export type RootStackParamList = {
  Cadastro: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.text,
    border: theme.colors.border,
    primary: theme.colors.neon
  }
};

export function AppNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainTabs} />
        ) : (
          <Stack.Screen name="Cadastro" component={RegistrationScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function MainTabs() {
  const { user } = useAuth();

  useEffect(() => {
    if (user && user.fineValue > 0) {
      Alert.alert("Multa pendente", `Você está com uma multa de ${user.fineValue} reais.`);
    }
  }, [user?.uid, user?.fineValue]);

  return (
    <Tabs.Navigator
      screenOptions={({ route }: { route: { name: string } }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          height: 76,
          paddingTop: 8,
          paddingBottom: 12
        },
        tabBarActiveTintColor: theme.colors.neon,
        tabBarInactiveTintColor: theme.colors.muted,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "800"
        },
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <Ionicons name={tabIcon(route.name)} size={size} color={color} />
        )
      })}
    >
      <Tabs.Screen name="Home" component={HomeScreen} options={{ title: "Home" }} />
      <Tabs.Screen name="Lances" component={LancesScreen} options={{ title: "Lances" }} />
      <Tabs.Screen name="Ranking" component={RankingPlayersScreen} options={{ title: "Ranking" }} />
      <Tabs.Screen name="Multas" component={FinesScreen} options={{ title: "Multa Valores" }} />
      <Tabs.Screen name="Procurar" component={ProfileSearchScreen} options={{ title: "Procurar Perfis" }} />
      <Tabs.Screen name="Perfil" component={ProfileScreen} options={{ title: "Perfil" }} />
    </Tabs.Navigator>
  );
}

function tabIcon(name: string): keyof typeof Ionicons.glyphMap {
  switch (name) {
    case "Home":
      return "star";
    case "Lances":
      return "videocam";
    case "Ranking":
      return "podium";
    case "Multas":
      return "cash";
    case "Procurar":
      return "search";
    case "Perfil":
      return "person-circle";
    default:
      return "ellipse";
  }
}
