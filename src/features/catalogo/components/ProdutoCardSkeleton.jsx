// src/features/catalogo/components/ProdutoCardSkeleton.jsx
import styles from './ProdutoCard.module.css'

export default function ProdutoCardSkeleton() {
  return (
    <article className={`${styles.card} skeleton`}>
      <div className={styles.topo}>
        <span className={`${styles.categoria} skeleton-text`} style={{ width: '60%' }}></span>
      </div>
      <h3 className={`${styles.nome} skeleton-text`} style={{ width: '80%' }}></h3>
      <p className={`${styles.descricao} skeleton-text`} style={{ width: '100%', height: '40px' }}></p>
      <p className={`${styles.preco} skeleton-text`} style={{ width: '40%' }}></p>
      <p className={`${styles.estoque} skeleton-text`} style={{ width: '30%' }}></p>
    </article>
  )
}