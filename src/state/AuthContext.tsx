import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";

import { currentUser, nearbyPlayers } from "../data/mockData";
import { Position, UserProfile } from "../types";

type AuthContextValue = {
  user: UserProfile | null;
  allUsers: UserProfile[];
  isAuthenticated: boolean;
  registerProfile: (payload: { name: string; phone: string; password: string; primaryPosition: Position }) => void;
  loginExisting: (payload: { name: string; password: string }) => boolean;
  setAdminStatus: (uid: string, isAdmin: boolean) => void;
  updateFineValue: (uid: string, fineValue: number) => void;
  updateStats: (uid: string, stats: Partial<UserProfile['stats']>) => void;
  updateRating: (uid: string, rating10: number) => void;
  updateProfile: (uid: string, updates: Partial<Pick<UserProfile, 'name' | 'bio' | 'photo'>>) => void;
  switchProfile: (uid: string) => void;
  addPlayerVote: (uid: string, vote: number) => void;
  resetPlayerVotes: (uid: string) => void;
  createLinkedProfile: () => void;
  switchProfile: (uid: string) => void;
  setMostVotedPlayer: (uid: string | null) => void;
  setBestGoalkeeperOfMonth: (uid: string, isBest: boolean) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([currentUser, ...nearbyPlayers]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const savedUsers = await AsyncStorage.getItem("allUsers");
        if (savedUsers) {
          const parsedUsers = JSON.parse(savedUsers);
          setAllUsers(parsedUsers);
        }
      } catch (error) {
        console.error("Erro ao carregar usuários:", error);
      }
    };
    loadUsers();
  }, []);

  const USER_STORAGE_KEY = "currentUser";

  const saveUsers = async (users: UserProfile[]) => {
    try {
      await AsyncStorage.setItem("allUsers", JSON.stringify(users));
    } catch (error) {
      console.error("Erro ao salvar usuários:", error);
    }
  };

  const saveCurrentUser = async (currentUser: UserProfile | null) => {
    try {
      if (currentUser) {
        await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        await AsyncStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch (error) {
      console.error("Erro ao salvar usuário atual:", error);
    }
  };

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const savedUsers = await AsyncStorage.getItem("allUsers");
        const savedCurrentUser = await AsyncStorage.getItem(USER_STORAGE_KEY);
        if (savedUsers) {
          const parsedUsers = JSON.parse(savedUsers);
          setAllUsers(parsedUsers);
        }
        if (savedCurrentUser) {
          const parsedUser = JSON.parse(savedCurrentUser);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error("Erro ao carregar usuários:", error);
      }
    };
    loadUsers();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      allUsers,
      isAuthenticated: Boolean(user),
      registerProfile: ({ name, phone, password, primaryPosition }) => {
        const profile: UserProfile = {
          uid: `user-${Date.now()}`,
          name,
          phone,
          password,
          age: 18,
          photo: "",
          positions: {
            primary: primaryPosition,
            secondary: primaryPosition
          },
          level: "Intermediário",
          bio: "Novo jogador do B12 Barsenlona. Pronto para entrar em campo.",
          rating: 5,
          rating10: 9.5,
          totalGames: 0,
          location: { latitude: -27.5949, longitude: -48.5482 },
          badges: ["B12 Barsenlona"],
          isAdmin: true,
          isVerified: true,
          fineValue: 0,
          fanRatingScore: 0,
          fanRatingCount: 0,
          stats: {
            yellowCards: 0,
            redCards: 0,
            foulsCommitted: 0,
            goalsScored: primaryPosition === "Goleiro" ? 0 : 3,
            assists: primaryPosition === "Goleiro" ? 0 : 2,
            goalsConceded: primaryPosition === "Goleiro" ? 4 : 0,
            cleanSheets: primaryPosition === "Goleiro" ? 3 : 0
          }
        };

        setUser(profile);
        saveCurrentUser(profile);
        setAllUsers((items) => {
          const newItems = [profile, ...items.filter((item) => item.uid !== profile.uid)];
          saveUsers(newItems);
          return newItems;
        });
      },
      loginExisting: ({ name, password }) => {
        const normalizedName = name.trim().toLowerCase();
        const normalizedPhone = name.replace(/\D/g, "");
        const found = allUsers.find((item) => {
          const itemName = item.name.trim().toLowerCase();
          const itemPhone = item.phone.replace(/\D/g, "");
          return (itemName === normalizedName || itemPhone === normalizedPhone) && item.password === password.trim();
        });
        if (!found) return false;
        setUser(found);
        saveCurrentUser(found);
        return true;
      },
          setAdminStatus: (uid, isAdmin) => {
        setAllUsers((items) => {
          const newItems = items.map((item) => (item.uid === uid ? { ...item, isAdmin, isVerified: isAdmin } : item));
          saveUsers(newItems);
          return newItems;
        });
        setUser((current) => {
          const updated = current?.uid === uid ? { ...current, isAdmin, isVerified: isAdmin } : current;
          if (updated) saveCurrentUser(updated);
          return updated;
        });
      },
      updateStats: (uid, stats) => {
        const applyDelta = (itemStats: UserProfile['stats']) => {
          const updated = { ...itemStats };
          Object.entries(stats).forEach(([key, value]) => {
            const statKey = key as keyof UserProfile['stats'];
            updated[statKey] = (updated[statKey] ?? 0) + (value ?? 0);
          });
          return updated;
        };

        setAllUsers((items) => {
          const newItems = items.map((item) => (item.uid === uid ? { ...item, stats: applyDelta(item.stats) } : item));
          saveUsers(newItems);
          return newItems;
        });
        setUser((current) => {
          const updated = current?.uid === uid ? { ...current, stats: applyDelta(current.stats) } : current;
          if (updated) saveCurrentUser(updated);
          return updated;
        });
      },
      updateRating: (uid, rating10) => {
        setAllUsers((items) => {
          const newItems = items.map((item) => (item.uid === uid ? { ...item, rating10 } : item));
          saveUsers(newItems);
          return newItems;
        });
        setUser((current) => {
          const updated = current?.uid === uid ? { ...current, rating10 } : current;
          if (updated) saveCurrentUser(updated);
          return updated;
        });
      },
      updateProfile: (uid, updates) => {
        setAllUsers((items) => {
          const newItems = items.map((item) => (item.uid === uid ? { ...item, ...updates } : item));
          saveUsers(newItems);
          return newItems;
        });
        setUser((current) => {
          const updated = current?.uid === uid ? { ...current, ...updates } : current;
          if (updated) saveCurrentUser(updated);
          return updated;
        });
      },
      createLinkedProfile: () => {
        if (!user) return;
        const isMatheusinho = user.name.toLowerCase().includes("matheusinho") && user.age === 29;
        const groupKey = user.accountGroup ?? user.uid;
        const groupProfiles = allUsers.filter((item) => (item.accountGroup ?? item.uid) === groupKey);
        if (!isMatheusinho || groupProfiles.length >= 2) return;

        const secondProfile: UserProfile = {
          uid: `user-${Date.now()}`,
          name: "Matheusinho 29",
          phone: user.phone,
          password: user.password,
          age: 29,
          photo: user.photo,
          positions: user.positions,
          level: user.level,
          bio: "Perfil alternativo do Matheusinho 29.",
          rating: user.rating,
          rating10: user.rating10,
          totalGames: user.totalGames,
          location: user.location,
          badges: [...user.badges],
          isAdmin: user.isAdmin,
          isVerified: user.isVerified,
          fineValue: user.fineValue,
          fanRatingScore: user.fanRatingScore,
          fanRatingCount: user.fanRatingCount,
          accountGroup: groupKey,
          stats: { ...user.stats }
        };

        setAllUsers((items) => {
          const newItems = [secondProfile, ...items];
          saveUsers(newItems);
          return newItems;
        });
        setUser(secondProfile);
        saveCurrentUser(secondProfile);
      },
      switchProfile: (uid) => {
        const found = allUsers.find((item) => item.uid === uid);
        if (!found) return;
        setUser(found);
        saveCurrentUser(found);
      },
      addPlayerVote: (uid, vote) => {
        setAllUsers((items) => {
          const newItems = items.map((item) =>
            item.uid === uid
              ? {
                  ...item,
                  fanRatingScore: item.fanRatingScore + vote,
                  fanRatingCount: item.fanRatingCount + 1
                }
              : item
          );
          saveUsers(newItems);
          return newItems;
        });
        setUser((current) => {
          const updated = current?.uid === uid
            ? {
                ...current,
                fanRatingScore: current.fanRatingScore + vote,
                fanRatingCount: current.fanRatingCount + 1
              }
            : current;
          if (updated) saveCurrentUser(updated);
          return updated;
        });
      },
      resetPlayerVotes: (uid) => {
        setAllUsers((items) => {
          const newItems = items.map((item) =>
            item.uid === uid
              ? {
                  ...item,
                  fanRatingScore: 0,
                  fanRatingCount: 0,
                  mostVotedPlayer: false
                }
              : item
          );
          saveUsers(newItems);
          return newItems;
        });
        setUser((current) => {
          const updated = current?.uid === uid
            ? { ...current, fanRatingScore: 0, fanRatingCount: 0, mostVotedPlayer: false }
            : current;
          if (updated) saveCurrentUser(updated);
          return updated;
        });
      },
      setMostVotedPlayer: (uid) => {
        setAllUsers((items) => {
          const newItems = items.map((item) => ({
            ...item,
            mostVotedPlayer: uid ? item.uid === uid : false
          }));
          saveUsers(newItems);
          return newItems;
        });
        setUser((current) => {
          const updated = current
            ? { ...current, mostVotedPlayer: current.uid === uid }
            : current;
          if (updated) saveCurrentUser(updated);
          return updated;
        });
      },
      setBestGoalkeeperOfMonth: (uid, isBest) => {
        setAllUsers((items) => {
          const newItems = items.map((item) =>
            item.positions.primary === "Goleiro"
              ? { ...item, bestGoalkeeperOfMonth: item.uid === uid && isBest }
              : item
          );
          saveUsers(newItems);
          return newItems;
        });
        setUser((current) => {
          const updated = current
            ? { ...current, bestGoalkeeperOfMonth: current.uid === uid && isBest }
            : current;
          if (updated) saveCurrentUser(updated);
          return updated;
        });
      },
      updateFineValue: (uid, fineValue) => {
        setAllUsers((items) => {
          const newItems = items.map((item) => (item.uid === uid ? { ...item, fineValue } : item));
          saveUsers(newItems);
          return newItems;
        });
        setUser((current) => {
          const updated = current?.uid === uid ? { ...current, fineValue } : current;
          if (updated) saveCurrentUser(updated);
          return updated;
        });
      },
      logout: () => {
        setUser(null);
        saveCurrentUser(null);
      }
    }),
    [allUsers, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth precisa estar dentro de AuthProvider");
  return context;
}
