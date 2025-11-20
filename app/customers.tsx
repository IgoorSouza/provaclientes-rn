import CustomerCard from "@/components/customer-card";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Customer, getCustomers } from "../services/customer-service";

export default function CustomersScreen() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchCustomers = useCallback(
    async (query: string = "") => {
      if (!refreshing) setLoading(true);
      setError(null);

      try {
        const response = await getCustomers(query);
        setCustomers(response.customers);
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Falha ao carregar a lista de clientes.";
        setError(errorMessage);
        Alert.alert("Erro", errorMessage);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [refreshing]
  );

  useFocusEffect(
    useCallback(() => {
      fetchCustomers(searchQuery);
    }, [fetchCustomers, searchQuery])
  );

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchCustomers(searchQuery);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery, fetchCustomers]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchCustomers(searchQuery);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clientes Cadastrados</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar cliente por nome..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {error && <Text style={styles.errorText}>{error}</Text>}

      {loading && !refreshing ? (
        <ActivityIndicator
          size="large"
          color="#007bff"
          style={{ marginTop: 50 }}
        />
      ) : (
        <FlatList
          data={customers}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CustomerCard customer={item} />}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={() => (
            <Text style={styles.emptyText}>
              {searchQuery
                ? `Nenhum cliente encontrado para "${searchQuery}"`
                : "Nenhum cliente cadastrado."}
            </Text>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
    color: "#333",
  },
  searchInput: {
    height: 45,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 15,
    marginHorizontal: 15,
    marginBottom: 20,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  errorText: {
    color: "#dc3545",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#6c757d",
  },
});
