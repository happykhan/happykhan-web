import styles from './ArticleTable.module.css'

export default function ArticleTable({ id, caption, layout, children }) {
  const captionId = `${id}-caption`

  return (
    <figure className={styles.figure} data-layout={layout}>
      <figcaption className={styles.caption} id={captionId}>{caption}</figcaption>
      <span className={styles.hint} data-table-scroll-hint>
        Scroll sideways to see all columns <span aria-hidden="true">→</span>
      </span>
      <div className={styles.scroll} role="region" aria-labelledby={captionId} tabIndex={0}>
        {children}
      </div>
    </figure>
  )
}
