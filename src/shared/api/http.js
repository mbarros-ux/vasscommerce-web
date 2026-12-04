// src/shared/api/http.js
import axios from 'axios';

const BASE_URL = '/api';

// Erro padronizado para o projeto
export class ApiError extends Error {
  constructor(mensagem, status, campos = {}) {
    super(mensagem);
    this.name = 'ApiError';
    this.status = status;
    this.campos = campos;
  }
}

// Configuração global
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export async function request(caminho, { method = 'GET', body, signal } = {}) {
  try {
    const res = await api.request({
      url: caminho,
      method,
      data: body, // Axios já faz JSON.stringify(body)
      signal,
      validateStatus: () => true // Impede o Axios de lançar erro em 4xx/5xx
    });

    // DELETE bem-sucedido (204) não tem corpo
    if (res.status === 204) return null;

    // Se a API respondeu com erro (400, 422, etc)
    if (res.status >= 400) {
      const dados = res.data;
      const mensagem = dados?.error || `Erro HTTP ${res.status}`;
      throw new ApiError(mensagem, res.status, dados?.fields ?? {});
    }

    // Sucesso (200, 201)
    return res.data;

  } catch (e) {
    // 1. Cancelamento proposital (AbortController)
    if (e.name === 'CanceledError' || e.code === 'ERR_CANCELED') throw e;
    
    // 2. Erro que já tratamos acima (ApiError)
    if (e instanceof ApiError) throw e;

    // 3. Erro de rede (API fora do ar) OU erro HTTP que o Axios lançou antes do validateStatus
    if (e.response) {
      // O Axios lançou o erro porque o validateStatus não funcionou como esperado
      const dados = e.response.data;
      const mensagem = dados?.error || `Erro HTTP ${e.response.status}`;
      throw new ApiError(mensagem, e.response.status, dados?.fields ?? {});
    } else {
      // Erro de rede real (sem resposta da API)
      throw new ApiError('Sem conexão com a API. Ela está rodando na porta 8080?', 0);
    }
  }
}