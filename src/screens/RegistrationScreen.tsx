import { useState } from "react";
import { Alert, ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { FormField } from "../components/FormField";
import { Screen } from "../components/Screen";
import { SegmentedControl } from "../components/SegmentedControl";
import { useAuth } from "../state/AuthContext";
import { positions, theme } from "../theme";
import { Position } from "../types";

type Mode = "cadastro" | "login";

export function RegistrationScreen() {
  const { registerProfile, loginExisting } = useAuth();
  const [mode, setMode] = useState<Mode>("cadastro");
  const [registerName, setRegisterName] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [primaryPosition, setPrimaryPosition] = useState<Position>("Meia");
  const [errorMessage, setErrorMessage] = useState("");

  function setModeAndReset(targetMode: Mode) {
    setMode(targetMode);
    setErrorMessage("");
    if (targetMode === "login") {
      setRegisterName("");
      setRegisterPhone("");
      setRegisterPassword("");
    } else {
      setLoginName("");
      setLoginPassword("");
    }
  }

  function handleSubmit() {
    if (mode === "login") {
      const nameOrPhone = loginName.trim();
      const password = loginPassword.trim();

      if (!nameOrPhone || !password) {
        setErrorMessage("Preencha nome ou telefone e senha.");
        Alert.alert("Dados incompletos", "Preencha nome ou telefone e senha.");
        return;
      }

      const ok = loginExisting({ name: nameOrPhone, password });
      if (!ok) {
        setErrorMessage("Conta não encontrada. Confira nome, telefone ou senha.");
        Alert.alert("Conta não encontrada", "Confira o nome, telefone ou senha.");
        return;
      }

      setErrorMessage("");
      return;
    }

    if (!registerName.trim() || !registerPassword.trim()) {
      Alert.alert("Dados incompletos", "Preencha nome completo e senha.");
      return;
    }

    if (!registerPhone.trim()) {
      Alert.alert("Cadastro incompleto", "Preencha o número de celular.");
      return;
    }

    registerProfile({
      name: registerName.trim(),
      phone: registerPhone.trim(),
      password: registerPassword,
      primaryPosition
    });
  }

  return (
    <Screen scroll={false}>
      <ImageBackground
        source={{ uri: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200" }}
        style={styles.hero}
        imageStyle={styles.heroImage}
      >
        <View style={styles.overlay} />
        <View style={styles.content}>
          <Text style={styles.logo}>B12</Text>
          <Text style={styles.title}>B12 Barsenlona</Text>
          <Text style={styles.subtitle}>
            {mode === "cadastro" ? "Crie sua conta para entrar no elenco." : "Entre em uma conta existente."}
          </Text>

          <View style={styles.form}>
            <View style={styles.switcher}>
              <Pressable onPress={() => setModeAndReset("cadastro")} style={[styles.switchText, mode === "cadastro" && styles.switchActive, styles.switchButton]}>
                <Text style={[styles.switchTextText, mode === "cadastro" && styles.switchActiveText]}>Criar conta</Text>
              </Pressable>
              <Pressable onPress={() => setModeAndReset("login")} style={[styles.switchText, mode === "login" && styles.switchActive, styles.switchButton]}>
                <Text style={[styles.switchTextText, mode === "login" && styles.switchActiveText]}>Entrar em conta existente</Text>
              </Pressable>
            </View>

            <FormField
              label={mode === "cadastro" ? "Nome completo" : "Nome ou telefone"}
              value={mode === "cadastro" ? registerName : loginName}
              onChangeText={mode === "cadastro" ? setRegisterName : setLoginName}
              placeholder={mode === "cadastro" ? "Ex: João da Silva" : "Nome ou telefone"}
              autoCapitalize={mode === "cadastro" ? "words" : "none"}
            />
            {mode === "cadastro" ? (
              <>
                <FormField
                  label="Número de celular"
                  value={registerPhone}
                  onChangeText={(value) => setRegisterPhone(formatPhone(value))}
                  placeholder="Ex: (48) 99999-9999"
                  keyboardType="phone-pad"
                />
                <Text style={styles.label}>Posição</Text>
                <SegmentedControl options={positions} value={primaryPosition} onChange={setPrimaryPosition} />
              </>
            ) : null}
            <FormField
              label="Senha"
              value={mode === "cadastro" ? registerPassword : loginPassword}
              onChangeText={mode === "cadastro" ? setRegisterPassword : setLoginPassword}
              placeholder="Digite sua senha"
              secureTextEntry
            />
            {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
            <AppButton
              title={mode === "cadastro" ? "Criar conta" : "Entrar"}
              icon={mode === "cadastro" ? "person-add" : "log-in"}
              onPress={handleSubmit}
            />
          </View>
        </View>
      </ImageBackground>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    flex: 1,
    justifyContent: "flex-end"
  },
  heroImage: {
    opacity: 0.86
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.58)"
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    gap: theme.spacing.md
  },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 38,
    overflow: "hidden",
    backgroundColor: theme.colors.neon,
    color: theme.colors.black,
    fontWeight: "900",
    fontSize: 26,
    lineHeight: 76,
    textAlign: "center"
  },
  title: {
    color: theme.colors.text,
    fontSize: 42,
    fontWeight: "900"
  },
  subtitle: {
    color: theme.colors.text,
    fontSize: 17,
    lineHeight: 24
  },
  form: {
    backgroundColor: "rgba(12,18,15,0.94)",
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    gap: theme.spacing.md
  },
  switcher: {
    flexDirection: "row",
    gap: theme.spacing.sm
  },
  switchText: {
    flex: 1,
    color: theme.colors.muted,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    textAlign: "center",
    paddingVertical: 10,
    fontWeight: "900"
  },
  switchActive: {
    color: theme.colors.black,
    backgroundColor: theme.colors.neon,
    borderColor: theme.colors.neon
  },
  switchButton: {
    flex: 1,
    borderRadius: theme.radius.sm,
    overflow: "hidden"
  },
  switchTextText: {
    color: theme.colors.muted,
    textAlign: "center",
    paddingVertical: 10,
    fontWeight: "900"
  },
  switchActiveText: {
    color: theme.colors.black
  },
  label: {
    color: theme.colors.text,
    fontWeight: "900"
  },
  errorText: {
    color: theme.colors.danger,
    fontWeight: "800",
    textAlign: "center"
  }
});

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
