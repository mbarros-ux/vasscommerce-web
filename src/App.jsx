// src/App.jsx
import { Routes, Route } from 'react-router-dom'
import { CatalogoPage, ProdutoFormPage } from '@/features/catalogo'
import { CategoriasPage, CategoriaFormPage } from '@/features/categorias'
import { Cabecalho } from '@/shared/components'

export default function App() {
  return (
    <>
      <Cabecalho />
      <main className="container">
        <Routes>
          <Route path="/" element={<CatalogoPage />} />
          <Route path="/produtos/novo" element={<ProdutoFormPage />} />
          <Route path="/produtos/:id/editar" element={<ProdutoFormPage />} />
          <Route path="/categorias" element={<CategoriasPage />} />
          <Route path="/categorias/novo" element={<CategoriaFormPage />} />
          <Route path="/categorias/:id/editar" element={<CategoriaFormPage />} />
        </Routes>
      </main>
    </>
  )
}