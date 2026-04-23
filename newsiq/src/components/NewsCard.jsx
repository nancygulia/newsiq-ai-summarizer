import React, { useState } from 'react'
import { stripHtml, formatDate, extractDomain, summarizeArticle } from '../api'
import styles from './NewsCard.module.css'

export default function NewsCard({ article }) {
  const [expanded, setExpanded] = useState(false)
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(false)

  const description = stripHtml(article.description || '')
  const source = article.author || extractDomain(article.link) || 'News'
  const date = formatDate(article.pubDate)

  function handleSummarize(e) {
    e.stopPropagation()
    if (summary || loading) return
    setLoading(true)
    // Small delay to show loading state (summarizer is synchronous but fast)
    setTimeout(() => {
      const result = summarizeArticle(article.title, article.description)
      setSummary(result)
      setLoading(false)
    }, 600)
  }

  return (
    <div
      className={`${styles.card} ${expanded ? styles.expanded : ''}`}
      onClick={!expanded ? () => setExpanded(true) : undefined}
    >
      {expanded && (
        <button className={styles.closeBtn} onClick={() => setExpanded(false)}>✕</button>
      )}

      <div className={styles.source}>{source}</div>
      <h2 className={styles.title}>{article.title}</h2>
      {date && <div className={styles.date}>{date}</div>}
      {description && <p className={styles.description}>{description}</p>}

      {expanded && (
        <>
          <div className={styles.divider} />

          {article.link && (
            <a className={styles.readMore} href={article.link} target="_blank"
              rel="noopener noreferrer" onClick={e => e.stopPropagation()}>
              Read full article →
            </a>
          )}

          {!summary && !loading && (
            <button className={styles.aiBtn} onClick={handleSummarize}>
              <span className={styles.aiDot} />
              Smart Summarize
            </button>
          )}

          {loading && (
            <div className={styles.summaryBox}>
              <div className={styles.summaryLabel}>Summary</div>
              <div className={styles.summaryLoading}>
                <span className={styles.spinner} /> Analysing article...
              </div>
            </div>
          )}

          {summary && (
            <div className={styles.summaryBox}>
              <div className={styles.summaryLabel}>Smart Summary</div>
              <p className={styles.summaryText}>{summary}</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
