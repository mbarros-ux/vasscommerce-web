// src/features/categorias/components/CategoriaCard.jsx
export default function CategoriaCard({ categoria, onEditar, onExcluir }) {
  return (
    <article className="card-categoria">
      <div>
        <h3>{categoria.nome}</h3>
        {categoria.descricao && <p>{categoria.descricao}</p>}
      </div>
      <div className="acoes">
        <button type="button" className="secundario" onClick={() => onEditar(categoria.id)}>
          Editar
        </button>
        <button type="button" className="perigo" onClick={() => onExcluir(categoria)}>
          Excluir
        </button>
      </div>
    </article>
  )
}