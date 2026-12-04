// src/features/catalogo/services/produtosService.js
import { request } from '@/shared/api/http'

// GET /produtos, /produtos?categoriaId=2, /produtos?nome=teclado, ou os dois juntos
export function listarProdutos(filtros, signal) {
  const params = new URLSearchParams()
  if (filtros.categoriaId) params.append('categoriaId', filtros.categoriaId)
  if (filtros.nome) params.append('nome', filtros.nome)

  const query = params.toString() ? `?${params.toString()}` : ''
  return request(`/produtos${query}`, { signal })
}

export function buscarProduto(id, signal) {
  return request(`/produtos/${id}`, { signal })
}

export function criarProduto(dto) {
  return request('/produtos', { method: 'POST', body: dto })
}

export function atualizarProduto(id, dto) {
  return request(`/produtos/${id}`, { method: 'PUT', body: dto })
}

export function excluirProduto(id) {
  return request(`/produtos/${id}`, { method: 'DELETE' })
}