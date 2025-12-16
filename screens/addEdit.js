// screens/AddEdit.js
import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";
import { auth } from "../firebase";

export default function AddEdit({ navigation, route }) {
  const character = route.params?.character || {};
  const [nome, setNome] = useState(character.nome || "");
  const [aldeia, setAldeia] = useState(character.aldeia || "");
  const [rank, setRank] = useState(character.rank || "");
  const [cla, setCla] = useState(character.cla || "");

  async function saveCharacter() {
    try {
      const token = await auth.currentUser.getIdToken();
      const method = character.id ? "PUT" : "POST";
      const url = character.id
        ? `http://localhost:8000/api/naruto/${character.id}`
        : "http://localhost:8000/api/naruto";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nome, aldeia, rank, cla }),
      });

      if (!res.ok) {
        throw new Error("Erro ao salvar personagem");
      }

      navigation.goBack();
    } catch (err) {
      console.error(err);
      alert("Erro ao salvar personagem");
    }
  }

  return (
    <View style={styles.container}>
      <TextInput placeholder="Nome" style={styles.input} value={nome} onChangeText={setNome} />
      <TextInput placeholder="Aldeia" style={styles.input} value={aldeia} onChangeText={setAldeia} />
      <TextInput placeholder="Rank" style={styles.input} value={rank} onChangeText={setRank} />
      <TextInput placeholder="Clã" style={styles.input} value={cla} onChangeText={setCla} />

      <TouchableOpacity style={styles.button} onPress={saveCharacter}>
        <Text style={{ color: "#fff" }}>{character.id ? "Atualizar" : "Adicionar"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4f6fa" },
  input: { backgroundColor: "#fff", padding: 15, borderRadius: 10, marginBottom: 15 },
  button: { backgroundColor: "#6C63FF", padding: 15, borderRadius: 10, alignItems: "center" },
});
