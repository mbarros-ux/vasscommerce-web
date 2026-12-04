// src/shared/components/Cabecalho.jsx
import { useNavigate, useLocation } from 'react-router-dom'

export default function Cabecalho() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <header className="cabecalho">
      <div className="container">
        <button type="button" className="marca" onClick={() => navigate('/')}>
          VassCommerce
        </button>
        <nav style={{ display: 'flex', gap: '1rem', marginLeft: 'auto' }}>
          <button
            type="button"
            className={location.pathname.startsWith('/produtos') || location.pathname === '/' ? 'ativo' : ''}
            onClick={() => navigate('/')}
            style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            Produtos
          </button>
          <button
            type="button"
            className={location.pathname.startsWith('/categorias') ? 'ativo' : ''}
            onClick={() => navigate('/categorias')}
            style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            Categorias
          </button>
        </nav>
      </div>
    </header>
  )
}