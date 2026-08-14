import axios from "axios";

/**
 * ============================================================
 * API CLIENT
 * ============================================================
 *
 * Este cliente HTTP é partilhado por todos os endpoints
 * existentes dentro do package @jm/api.
 *
 * Atualmente estamos a utilizar uma API pública de TESTE.
 *
 * Quando o Laravel estiver pronto, basta alterar a BASE_URL
 * para o endereço da nossa API real.
 *
 * Exemplo futuro:
 *
 * https://api.jmtech.ao/api
 *
 * ou:
 *
 * http://localhost:8000/api
 * ============================================================
 */

/**
 * URL temporária para desenvolvimento/testes.
 */
const BASE_URL = "https://dummyjson.com";

/**
 * Cliente HTTP central da aplicação.
 */
export const apiClient = axios.create({
  baseURL: BASE_URL,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },

  timeout: 10000,
});

/**
 * ============================================================
 * CONFIGURAÇÃO DA API REAL
 * ============================================================
 *
 * FUTURO:
 *
 * Quando o Laravel estiver pronto, podemos substituir a
 * BASE_URL acima por uma variável de ambiente.
 *
 * Exemplo:
 *
 * const BASE_URL = import.meta.env.VITE_API_URL;
 *
 * ou, dependendo da aplicação:
 *
 * const BASE_URL = process.env.API_URL;
 *
 * O ideal será posteriormente centralizar essa configuração
 * através do package @jm/config.
 * ============================================================
 */

/**
 * Configura a URL base da API.
 *
 * Pode ser utilizada futuramente para trocar entre:
 *
 * - desenvolvimento
 * - staging
 * - produção
 */
export function configureApi(baseURL: string): void {
  apiClient.defaults.baseURL = baseURL;
}

/**
 * Define o token de autenticação.
 *
 * Quando implementarmos Laravel Sanctum/JWT,
 * o token poderá ser configurado aqui.
 */
export function setAuthToken(token: string | null): void {
  if (token) {
    apiClient.defaults.headers.common.Authorization =
      `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common.Authorization;
  }
}