import React, { useState, useEffect } from 'react'
import { FEEDS } from './config'
import { fetchFeed } from './api'
import NewsCard from './components/NewsCard'
import styles from './App.module.css'

const CATEGORIES = Object.keys(FEEDS)

export default function App() {
  const [category, setCategory] = useState('Tech')
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadFeed(category)
  }, [category])

  async function loadFeed(cat) {
    setLoading(true)
    setError(null)
    setArticles([])
    try {
      const items = await fetchFeed(FEEDS[cat])
      setArticles(items)
    } catch (err) {
      setError('Could not load articles. Please try a different category.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.wrapper}>

      {/* Masthead */}
      <header className={styles.masthead}>
        <div className={styles.logo}>
          NewsIQ
          <span className={styles.logoTag}>AI News Summarizer</span>
        </div>
        <p className={styles.tagline}>Live headlines · Smart NLP Summaries · Built with React</p>
      </header>

      {/* Category Tabs */}
      <nav className={styles.tabs}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`${styles.tab} ${category === cat ? styles.activeTab : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Feed */}
      <main className={styles.feed}>
        {loading && (
          <div className={styles.loading}>
            <span className={styles.spinner} />
            Loading {category} headlines...
          </div>
        )}

        {error && (
          <div className={styles.errorBox}>
            <p>{error}</p>
            <button className={styles.retryBtn} onClick={() => loadFeed(category)}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className={styles.grid}>
            {articles.map((article, i) => (
              <NewsCard key={i} article={article} index={i} />
            ))}
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        Built with React · Custom NLP · Live RSS · by Nancy Gulia
      </footer>
    </div>
  )
}
