import styles from './CardAtivo.module.css'

interface CardAtivoProps {
  titulo: string
  children: React.ReactNode
}

export function CardAtivo({ titulo, children }: CardAtivoProps) {
  return (
    <div className={styles.card}>
      <h2>{titulo}</h2>
      {children}
    </div>
  )
}