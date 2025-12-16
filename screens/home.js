import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Home({ navigation }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const token = await auth.currentUser.getIdToken();
      const res = await fetch("http://localhost:8000/api/naruto", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
      alert("Erro ao carregar dados");
    }
  }

  async function deleteCharacter(id) {
    Alert.alert("Confirmação", "Deseja realmente excluir?", [
      { text: "Cancelar" },
      {
        text: "Excluir",
        onPress: async () => {
          try {
            const token = await auth.currentUser.getIdToken();
            await fetch(`http://localhost:8000/api/naruto/${id}`, {
              method: "DELETE",
              headers: { Authorization: `Bearer ${token}` },
            });
            fetchData();
          } catch (err) {
            console.error(err);
            alert("Erro ao excluir");
          }
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Personagens</Text>

      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("AddEdit")}>
        <Text style={{ color: "#fff" }}>Adicionar Novo</Text>
      </TouchableOpacity>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.nome}</Text>
            <Text>Aldeia: {item.aldeia || "-"}</Text>
            <Text>Rank: {item.rank || "-"}</Text>
            <Text>Clã: {item.cla || "-"}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => navigation.navigate("AddEdit", { character: item })}
              >
                <Text style={{ color: "#fff" }}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteCharacter(item.id)}>
                <Text style={{ color: "#fff" }}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.logout}
        onPress={async () => {
          await signOut(auth);
          navigation.replace("Login");
        }}
      >
        <Text style={{ color: "#fff" }}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4f6fa" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  card: { backgroundColor: "#fff", padding: 15, borderRadius: 10, marginBottom: 10 },
  name: { fontWeight: "bold", fontSize: 18 },
  actions: { flexDirection: "row", marginTop: 10, justifyContent: "space-between" },
  editBtn: { backgroundColor: "#6C63FF", padding: 10, borderRadius: 8 },
  deleteBtn: { backgroundColor: "#FF3B30", padding: 10, borderRadius: 8 },
  addBtn: { backgroundColor: "#28a745", padding: 15, borderRadius: 10, alignItems: "center", marginBottom: 10 },
  logout: { backgroundColor: "#6C63FF", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 10 },
});
