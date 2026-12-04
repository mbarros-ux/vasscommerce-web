// src/features/categorias/components/CategoriaForm.jsx
import { useState } from 'react'
import { Aviso, Campo } from '@/shared/components'
import { paraDto, validar } from '../utils/categoriaFormulario'

export default function CategoriaForm({
  valoresIniciais,
  onEnviar,
  onCancelar,
}) {
  const [form, setForm] = useState(valoresIniciais)
  const [erros, setErros] = useState({})
  const [erroGeral, setErroGeral] = useState(null)
  const [enviando, setEnviando] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((anterior) => ({ ...anterior, [name]: value }))
    setErros((anteriores) => ({ ...anteriores, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errosLocais = validar(form)
    setErros(errosLocais)
    setErroGeral(null)
    if (Object.keys(errosLocais).length > 0) return

    setEnviando(true)
    try {
      await onEnviar(paraDto(form))
    } catch (ex) {
      setErros(ex.campos ?? {})
      setErroGeral(ex.message)
    } finally {
      setEnviando(false)
    }
  }

  function acessibilidade(campo) {
    return {
      'aria-invalid': Boolean(erros[campo]),
      'aria-describedby': erros[campo] ? `${campo}-erro` : undefined,
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      {erroGeral && <Aviso tipo="erro">{erroGeral}</Aviso>}

      <Campo id="nome" rotulo="Nome" erro={erros.nome}>
        <input
          id="nome"
          name="nome"
          value={form.nome}
          onChange={handleChange}
          {...acessibilidade('nome')}
        />
      </Campo>

      <Campo id="descricao" rotulo="Descrição (opcional)" erro={erros.descricao}>
        <textarea
          id="descricao"
          name="descricao"
          rows="3"
          value={form.descricao}
          onChange={handleChange}
          {...acessibilidade('descricao')}
        />
      </Campo>

      <div className="botoes">
        <button type="button" className="secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" disabled={enviando}>
          {enviando ? 'Salvando...' : 'Salvar'}
        </button>
      </div>
    </form>
  )
}