const API_BASE_URL = "https://extensaoiii-api.onrender.com";

export interface AuthResponse {
  token: string;
}

let inMemoryToken: string | null = null;

export const setToken = (token: string) => {
  inMemoryToken = token;
};

export const getToken = () => {
  return inMemoryToken;
};

export async function loginUser(
  email: string,
  password: string
): Promise<AuthResponse> {
  const url = `${API_BASE_URL}/auth`;
  const authRequest = { email, password };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(authRequest),
  });

  if (response.status === 404) {
    throw new Error("Usuário não encontrado.");
  }

  if (response.status === 401) {
    throw new Error("Senha incorreta.");
  }

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Erro de login com status ${response.status}: ${
        errorText || "Erro desconhecido."
      }`
    );
  }

  const data: AuthResponse = await response.json();
  setToken(data.token);

  return data;
}
