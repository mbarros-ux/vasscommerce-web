// src/features/categorias/services/categoriasService.js
import { request } from '@/shared/api/http'

export function listarCategorias(signal) {
  return request('/categorias', { signal })
}

export function buscarCategoria(id, signal) {
  return request(`/categorias/${id}`, { signal })
}

export function criarCategoria(dto) {
  return request('/categorias', { method: 'POST', body: dto })
}

export function atualizarCategoria(id, dto) {
  return request(`/categorias/${id}`, { method: 'PUT', body: dto })
}

export function excluirCategoria(id) {
  return request(`/categorias/${id}`, { method: 'DELETE' })
}