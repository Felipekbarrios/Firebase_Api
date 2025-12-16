import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function login() {
    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigation.replace("Home");
    } catch (e) {
      console.log(e);
      alert("Email ou senha inválidos");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo 👋</Text>
      <Text style={styles.subtitle}>Faça login para continuar</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#999"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Senha"
        placeholderTextColor="#999"
        secureTextEntry={true}
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.button} onPress={login}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Não tem conta?{" "}
        <Text style={styles.link} onPress={() => navigation.navigate("Register")}>
          Criar agora
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#F4F6FA" },
  title: { fontSize: 26, fontWeight: "bold", color: "#2F2E41", marginBottom: 10 },
  subtitle: { color: "#777", marginBottom: 20, textAlign: "center" },
  input: { backgroundColor: "#F1F1F1", borderRadius: 12, padding: 14, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: "#6C63FF", padding: 15, borderRadius: 12, alignItems: "center", marginTop: 10 },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
  footer: { textAlign: "center", marginTop: 20, color: "#777" },
  link: { color: "#6C63FF", fontWeight: "bold" },
});
