// src/features/catalogo/pages/CatalogoPage.jsx
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Aviso } from '@/shared/components'
import { FiltroProdutos, ListaProdutos } from '../components'
import { useCategorias } from '../hooks/useCategorias'
import { useProdutos } from '../hooks/useProdutos'
import { excluirProduto } from '../services/produtosService'
import ProdutoCardSkeleton from '../components/ProdutoCardSkeleton'

export default function CatalogoPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const aviso = location.state?.aviso || null

  const [categoriaId, setCategoriaId] = useState('')
  const [busca, setBusca] = useState('')
  const [debounceBusca, setDebounceBusca] = useState('')

  const { categorias } = useCategorias()
  const { produtos, carregando, erro, removerDaLista } = useProdutos({
    categoriaId,
    nome: debounceBusca,
  })

  useEffect(() => {
    const timer = setTimeout(() => setDebounceBusca(busca), 400)
    return () => clearTimeout(timer)
  }, [busca])

  async function excluir(produto) {
    if (!window.confirm(`Excluir "${produto.nome}"?`)) return
    try {
      await excluirProduto(produto.id)
      removerDaLista(produto.id)
      navigate('/', { state: { aviso: { tipo: 'sucesso', texto: `"${produto.nome}" foi excluído.` } } })
    } catch (e) {
      navigate('/', { state: { aviso: { tipo: 'erro', texto: e.message } } })
    }
  }

  return (
    <section>
      <div className="topo">
        <h2>Produtos</h2>
        <button type="button" onClick={() => navigate('/produtos/novo')}>+ Novo produto</button>
      </div>

      {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}

      <FiltroProdutos
        categorias={categorias}
        categoriaId={categoriaId}
        onCategoriaChange={setCategoriaId}
        busca={busca}
        onBuscaChange={setBusca}
      />

      {carregando && (
        <div className="grade">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <ProdutoCardSkeleton key={i} />
          ))}
        </div>
      )}

      {erro && <Aviso tipo="erro">Erro: {erro}</Aviso>}

      {!carregando && !erro && (
        <ListaProdutos produtos={produtos} onEditar={(id) => navigate(`/produtos/${id}/editar`)} onExcluir={excluir} />
      )}
    </section>
  )
}