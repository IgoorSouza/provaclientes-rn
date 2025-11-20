import { getToken } from "./auth-service";

const API_BASE_URL = "https://extensaoiii-api.onrender.com";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string | null;
  totalPurchasesValue: number | null;
}

export interface CustomersResponse {
  customers: Customer[];
  totalCount: number;
}

export async function getCustomers(
  query: string = ""
): Promise<CustomersResponse> {
  const token = getToken();

  if (!token) {
    throw new Error("Token de autenticação ausente. Por favor, faça login.");
  }

  const url = new URL(`${API_BASE_URL}/customer`);
  url.searchParams.append("pageSize", "999");
  if (query) {
    url.searchParams.append("name", query);
  }

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401) {
    throw new Error("Sessão expirada. Faça login novamente.");
  }

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Erro ao buscar clientes: ${response.status} - ${
        errorText || "Erro desconhecido."
      }`
    );
  }

  const data: CustomersResponse = await response.json();
  return data;
}
