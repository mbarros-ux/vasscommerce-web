// src/features/catalogo/hooks/useProdutos.js
import { useEffect, useState } from 'react'
import { listarProdutos } from '../services/produtosService'

export function useProdutos(filtros) {
  const [resultado, setResultado] = useState({
    filtrosAtuais: null,
    produtos: [],
    erro: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    listarProdutos(filtros, controller.signal)
      .then(dados => {
        setResultado({ filtrosAtuais: filtros, produtos: dados, erro: null })
      })
      .catch(e => {
        if (e.name === 'AbortError' || e.name === 'CanceledError' || e.code === 'ERR_CANCELED') return
        setResultado({ filtrosAtuais: filtros, produtos: [], erro: e.message })
      })

    return () => controller.abort()
  }, [filtros.categoriaId, filtros.nome])

  const carregando =
    resultado.filtrosAtuais?.categoriaId !== filtros.categoriaId ||
    resultado.filtrosAtuais?.nome !== filtros.nome

  function removerDaLista(id) {
    setResultado(anterior => ({
      ...anterior,
      produtos: anterior.produtos.filter(p => p.id !== id),
    }))
  }

  return {
    produtos: resultado.produtos,
    erro: carregando ? null : resultado.erro,
    carregando,
    removerDaLista,
  }
}