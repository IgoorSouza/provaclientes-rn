# 📱 provaclientes-rn

Este é um aplicativo móvel de gestão de clientes desenvolvido em **React Native** (usando Expo) que consome uma API externa para autenticação e listagem de dados.

## 🔑 Credenciais de Teste

Utilize as seguintes credenciais para acessar a aplicação:

| Campo | Valor |
| :--- | :--- |
| **Email** | `mobile@iftm.edu.br` |
| **Senha** | `mobile123` |

## 🚀 Como Rodar a Aplicação

Siga estes passos simples para iniciar o aplicativo no seu dispositivo móvel:

### Pré-requisitos

1.  **Node.js e npm/yarn:** Devem estar instalados na sua máquina.
2.  **Expo Go App:** Baixe o aplicativo "Expo Go" na App Store (iOS) ou Google Play Store (Android).

### Passos de Execução

1.  **Instalar Dependências:** No terminal, dentro da pasta do projeto, instale as dependências:
    ```bash
    npm install
    # ou
    # yarn install
    ```

2.  **Iniciar o Servidor Expo:** Inicie o servidor de desenvolvimento:
    ```bash
    npx expo start
    ```

3.  **Visualizar no Celular:**
    * Um QR Code será exibido no terminal e no seu navegador.
    * Abra o **aplicativo Expo Go** no seu celular.
    * Use a câmera do seu celular para **ler o QR Code** exibido no terminal ou no navegador.

O aplicativo será carregado automaticamente no seu dispositivo.

## 🔑 Credenciais de Autenticação

Para acessar o aplicativo, utilize as seguintes credenciais de teste:

| Campo | Valor |
| :--- | :--- |
| **Email** | `mobile@iftm.edu.br` |
| **Senha** | `mobile123` |

---

## ⚠️ Observação

Este aplicativo utiliza uma API hospedada no serviço gratuito [onrender.com](https://extensaoiii-api.onrender.com). Devido ao plano de hospedagem ser gratuito, o servidor pode hibernar após um período de inatividade.

- **Consequência:** As primeiras requisições (principalmente o login inicial) podem demorar mais que o normal ou, em alguns casos, falhar.
- **Solução:** Caso ocorra um erro de conexão ou *timeout*, por favor, aguarde alguns segundos e tente a operação de login novamente. O servidor deve estar ativo após a primeira tentativa, permitindo o funcionamento normal do aplicativo.
