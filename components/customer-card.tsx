import { Customer } from "@/services/customer-service";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function CustomerCard({ customer }: { customer: Customer }) {
  const handlePress = () => {
    router.push({
      pathname: "./customer-detail",
      params: {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        cpf: customer.cpf || "",
        totalPurchasesValue: customer.totalPurchasesValue?.toString() || "",
      },
    });
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.card}>
      <Text style={styles.name}>{customer.name}</Text>
      <Text style={styles.detail}>E-mail: {customer.email}</Text>
      <Text style={styles.detail}>Telefone: {customer.phone}</Text>
      {customer.totalPurchasesValue !== null && (
        <Text style={styles.purchases}>
          Compras Totais: R$ {customer.totalPurchasesValue.toFixed(2)}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginVertical: 7,
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    borderLeftWidth: 5,
    borderLeftColor: "#007bff",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  detail: {
    fontSize: 14,
    color: "#6c757d",
  },
  purchases: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
    color: "#28a745",
  },
});
