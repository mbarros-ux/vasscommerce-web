// src/features/categorias/pages/CategoriaFormPage.jsx
import { useParams, useNavigate } from 'react-router-dom'
import { Aviso } from '@/shared/components'
import { CategoriaForm } from '../components'
import { useCategorias } from '../hooks/useCategorias'
import { useCategoria } from '../hooks/useCategoria'
import { criarCategoria, atualizarCategoria } from '../services/categoriasService'
import { FORMULARIO_VAZIO, paraFormulario } from '../utils/categoriaFormulario'

export default function CategoriaFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const editando = id != null

  const { carregando: catCarregando, erro: catErro } = useCategorias()
  const existente = useCategoria(id)

  async function salvar(dto) {
    const salva = editando
      ? await atualizarCategoria(id, dto)
      : await criarCategoria(dto)

    navigate('/categorias', {
      state: { aviso: { tipo: 'sucesso', texto: `"${salva.nome}" foi salva.` } }
    })
  }

  function onCancelar() {
    navigate(-1)
  }

  if (catCarregando || existente.carregando) {
    return <p>Carregando...</p>
  }

  const erro = catErro || existente.erro
  if (erro) {
    return (
      <>
        <Aviso tipo="erro">Erro: {erro}</Aviso>
        <button type="button" className="secundario" onClick={onCancelar}>Voltar</button>
      </>
    )
  }

  return (
    <section>
      <h2>{editando ? 'Editar categoria' : 'Nova categoria'}</h2>
      <CategoriaForm
        valoresIniciais={editando ? paraFormulario(existente.categoria) : FORMULARIO_VAZIO}
        onEnviar={salvar}
        onCancelar={onCancelar}
      />
    </section>
  )
}