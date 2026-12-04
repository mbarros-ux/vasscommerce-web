// src/features/catalogo/hooks/useProduto.js
import { useEffect, useState } from 'react'
import { buscarProduto } from '../services/produtosService'

export function useProduto(id) {
  const [produto, setProduto] = useState(null)
  const [carregando, setCarregando] = useState(id != null)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    if (id == null) return

    const controller = new AbortController()
    buscarProduto(id, controller.signal)
      .then(dados => setProduto(dados))
      .catch(e => {
        // Axios usa CanceledError, fetch usava AbortError
        if (e.name === 'AbortError' || e.name === 'CanceledError' || e.code === 'ERR_CANCELED') return
        setErro(e.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setCarregando(false)
      })

    return () => controller.abort()
  }, [id])

  return { produto, carregando, erro }
}