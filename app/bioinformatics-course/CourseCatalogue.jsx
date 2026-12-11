'use client'

import { useState } from 'react'
import styles from './course.module.css'

export default function CourseCatalogue({ modules }) {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('')
  const search = query.trim().toLowerCase()
  const visibleModules = modules.filter(({ id, searchable }) => (
    (!topic || topic === id) && searchable.toLowerCase().includes(search)
  ))

  return (
    <>
      <div className={styles.catalogueToolbar}>
        <label className={styles.catalogueSearch}>
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4" />
          </svg>
          <span className={styles.visuallyHidden}>Search modules and lessons</span>
          <input type="search" placeholder="Search modules and lessons" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label className={styles.catalogueSelect}>
          <span className={styles.visuallyHidden}>Filter by topic</span>
          <select value={topic} onChange={(event) => setTopic(event.target.value)}>
            <option value="">All topics</option>
            {modules.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <p className={styles.moduleCount} aria-live="polite">
          {visibleModules.length} {visibleModules.length === 1 ? 'module' : 'modules'}
        </p>
      </div>
      {visibleModules.length ? (
        <div className={styles.moduleGrid}>
          {visibleModules.map(({ id, card }) => <div key={id} id={id}>{card}</div>)}
        </div>
      ) : (
        <p className={styles.emptyResult}>No modules match your search.</p>
      )}
    </>
  )
}
