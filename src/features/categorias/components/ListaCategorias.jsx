// src/features/categorias/components/ListaCategorias.jsx
export default function ListaCategorias({ categorias, onEditar, onExcluir }) {
  if (categorias.length === 0) {
    return <p>Nenhuma categoria encontrada.</p>
  }

  return (
    <div className="grade-categorias">
      {categorias.map(c => (
        <article key={c.id} className="card-categoria">
          <div className="info">
            <h3>{c.nome}</h3>
            {c.descricao && <p>{c.descricao}</p>}
          </div>
          <div className="acoes">
            <button type="button" className="secundario" onClick={() => onEditar(c.id)}>
              Editar
            </button>
            <button type="button" className="perigo" onClick={() => onExcluir(c)}>
              Excluir
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}