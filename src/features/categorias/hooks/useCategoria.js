// src/features/categorias/hooks/useCategoria.js
import { useEffect, useState } from 'react'
import { buscarCategoria } from '../services/categoriasService'

export function useCategoria(id) {
  const [categoria, setCategoria] = useState(null)
  const [carregando, setCarregando] = useState(id != null)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    if (id == null) return

    const controller = new AbortController()
    buscarCategoria(id, controller.signal)
      .then(dados => setCategoria(dados))
      .catch(e => {
        if (e.name === 'AbortError' || e.name === 'CanceledError' || e.code === 'ERR_CANCELED') return
        setErro(e.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setCarregando(false)
      })

    return () => controller.abort()
  }, [id])

  return { categoria, carregando, erro }
}