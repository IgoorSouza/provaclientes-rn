import DetailRow from "@/components/detail-row";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

interface CustomerDetailParams {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf?: string;
  totalPurchasesValue?: string;
}

export default function CustomerDetailScreen() {
  const params = useLocalSearchParams() as unknown as CustomerDetailParams;

  const customer = {
    id: params.id,
    name: params.name,
    email: params.email,
    phone: params.phone,
    cpf: params.cpf || null,
    totalPurchasesValue: params.totalPurchasesValue
      ? parseFloat(params.totalPurchasesValue)
      : null,
  };

  if (!customer.id || !customer.name) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>
          Erro: Dados do cliente ausentes ou incompletos.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarText}>
          {customer.name.charAt(0).toUpperCase()}
        </Text>
      </View>

      <Text style={styles.title}>{customer.name}</Text>

      <View style={styles.card}>
        <DetailRow label="E-mail" value={customer.email} />
        <DetailRow label="Telefone" value={customer.phone} />
        <DetailRow label="CPF" value={customer.cpf || "Não Informado"} />
        <DetailRow
          label="Valor Total de Compras"
          value={`R$ ${customer.totalPurchasesValue?.toFixed(2) || "0.00"}`}
          highlight={true}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f5f5f5",
    flexGrow: 1,
    alignItems: "center",
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#007bff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#555",
  },
  placeholderText: {
    fontStyle: "italic",
    color: "#999",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "#dc3545",
    fontSize: 16,
  },
});
