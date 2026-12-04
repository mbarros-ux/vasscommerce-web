// src/features/categorias/pages/CategoriasPage.jsx
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Aviso } from '@/shared/components'
import { ListaCategorias } from '../components'
import { useCategorias } from '../hooks/useCategorias'
import { excluirCategoria } from '../services/categoriasService'

export default function CategoriasPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const aviso = location.state?.aviso

  const { categorias, carregando, erro } = useCategorias()
  const [busca, setBusca] = useState('')

  const termo = busca.trim().toLowerCase()
  const visiveis = categorias.filter(c => c.nome.toLowerCase().includes(termo))

  async function excluir(categoria) {
    if (!window.confirm(`Excluir "${categoria.nome}"?`)) return
    try {
      await excluirCategoria(categoria.id)
      navigate('/categorias', {
        state: { aviso: { tipo: 'sucesso', texto: `"${categoria.nome}" foi excluída.` } }
      })
    } catch (e) {
      const mensagem = e.status === 409
        ? `"${categoria.nome}" possui produtos vinculados e não pode ser excluída.`
        : e.message
      navigate('/categorias', {
        state: { aviso: { tipo: 'erro', texto: mensagem } }
      })
    }
  }

  return (
    <section>
      <div className="topo">
        <h2>Categorias</h2>
        <button type="button" onClick={() => navigate('/categorias/novo')}>
          + Nova categoria
        </button>
      </div>

      {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}

      <div className="filtros">
        <div>
          <label htmlFor="filtro-nome">Buscar pelo nome</label>
          <input
            id="filtro-nome"
            type="search"
            placeholder="Ex.: áudio"
            value={busca}
            onChange={e => setBusca(e.target.value)}
          />
        </div>
      </div>

      {carregando && <p>Carregando categorias...</p>}
      {erro && <Aviso tipo="erro">Erro: {erro}</Aviso>}

      {!carregando && !erro && (
        <ListaCategorias
          categorias={visiveis}
          onEditar={(id) => navigate(`/categorias/${id}/editar`)}
          onExcluir={excluir}
        />
      )}
    </section>
  )
}