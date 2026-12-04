// src/features/catalogo/pages/ProdutoFormPage.jsx
import { useParams, useNavigate } from 'react-router-dom'
import { Aviso } from '@/shared/components'
import { ProdutoForm } from '../components'
import { useCategorias } from '../hooks/useCategorias'
import { useProduto } from '../hooks/useProduto'
import { atualizarProduto, criarProduto } from '../services/produtosService'
import { FORMULARIO_VAZIO, paraFormulario } from '../utils/produtoFormulario'

export default function ProdutoFormPage() {
  const { id } = useParams() // undefined = novo, string = editar
  const navigate = useNavigate()
  const editando = id != null

  const categorias = useCategorias()
  const existente = useProduto(editando ? Number(id) : null)

  async function salvar(dto) {
    const salvo = editando
      ? await atualizarProduto(Number(id), dto)
      : await criarProduto(dto)
    navigate('/', { state: { aviso: { tipo: 'sucesso', texto: `"${salvo.nome}" foi salvo.` } } })
  }

  if (categorias.carregando || existente.carregando) {
    return <p>Carregando...</p>
  }

  const erro = categorias.erro || existente.erro
  if (erro) {
    return (
      <>
        <Aviso tipo="erro">Erro: {erro}</Aviso>
        <button type="button" className="secundario" onClick={() => navigate('/')}>
          Voltar
        </button>
      </>
    )
  }

  return (
    <section>
      <h2>{editando ? 'Editar produto' : 'Novo produto'}</h2>
      <ProdutoForm
        categorias={categorias.categorias}
        valoresIniciais={editando ? paraFormulario(existente.produto) : FORMULARIO_VAZIO}
        onEnviar={salvar}
        onCancelar={() => navigate('/')}
      />
    </section>
  )
}