// src/features/categorias/utils/categoriaFormulario.js
export const FORMULARIO_VAZIO = {
  nome: '',
  descricao: '',
}

export function paraDto(form) {
  return {
    nome: form.nome.trim(),
    descricao: form.descricao.trim() || null,
  }
}

export function validar(form) {
  const erros = {}
  if (!form.nome.trim()) erros.nome = 'Informe o nome.'
  if (form.nome.trim().length > 0 && form.nome.trim().length < 2) {
    erros.nome = 'O nome deve ter ao menos 2 caracteres.'
  }
  return erros
}

export function paraFormulario(categoria) {
  return {
    nome: categoria.nome,
    descricao: categoria.descricao ?? '',
  }
}