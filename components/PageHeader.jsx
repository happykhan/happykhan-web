import styles from './PageHeader.module.css'

export default function PageHeader({ title, id, children }) {
  return (
    <header className={styles.header}>
      <h1 id={id}>{title}</h1>
      {children}
    </header>
  )
}
