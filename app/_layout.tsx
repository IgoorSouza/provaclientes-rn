import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="login"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="customers"
        options={{
          title: "Lista de Clientes",
        }}
      />

      <Stack.Screen
        name="customer-detail"
        options={{
          title: "Detalhes do Cliente",
          headerBackTitle: "Clientes",
        }}
      />
    </Stack>
  );
}
