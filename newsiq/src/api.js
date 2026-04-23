import { RSS2JSON_BASE } from './config'

export function stripHtml(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  return doc.body.textContent || ''
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isNaN(date)) return ''
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function extractDomain(url) {
  try { return new URL(url).hostname.replace('www.', '') } catch { return '' }
}

export async function fetchFeed(feedUrl) {
  const url = RSS2JSON_BASE + encodeURIComponent(feedUrl)
  const res = await fetch(url)
  const data = await res.json()
  if (data.status !== 'ok') throw new Error('Failed to load feed')
  return (data.items || []).slice(0, 9)
}

// ─── Custom NLP Extractive Summarizer ─────────────────────────────────────
// Built from scratch: scores sentences using TF-IDF-inspired word frequency.
// No external AI API — pure JavaScript NLP.

const STOP_WORDS = new Set([
  'a','an','the','and','or','but','in','on','at','to','for','of','with',
  'is','are','was','were','be','been','being','have','has','had','do',
  'does','did','will','would','could','should','may','might','shall',
  'this','that','these','those','it','its','i','we','you','he','she',
  'they','them','their','our','your','his','her','from','by','as','not',
  'said','says','also','after','before','during','about','into','over',
  'than','then','when','where','which','who','what','how','all','more',
])

function tokenize(text) {
  return text.toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOP_WORDS.has(w))
}

function buildWordFreq(sentences) {
  const freq = {}
  sentences.forEach(s => tokenize(s).forEach(w => { freq[w] = (freq[w] || 0) + 1 }))
  const max = Math.max(...Object.values(freq), 1)
  Object.keys(freq).forEach(w => (freq[w] /= max))
  return freq
}

function scoreSentence(sentence, wordFreq) {
  const words = tokenize(sentence)
  if (words.length < 4) return 0
  return words.reduce((sum, w) => sum + (wordFreq[w] || 0), 0) / words.length
}

export function summarizeArticle(title, description) {
  const raw = stripHtml(description || '')
  const combined = `${title}. ${raw}`

  const sentences = combined
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(s => s.length > 30 && s.length < 500)

  if (sentences.length <= 3) return sentences.join(' ') || 'No content available to summarize.'

  const wordFreq = buildWordFreq(sentences)

  return sentences
    .map((s, i) => ({ sentence: s, score: scoreSentence(s, wordFreq), index: i }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .sort((a, b) => a.index - b.index)
    .map(x => x.sentence)
    .join(' ')
}
