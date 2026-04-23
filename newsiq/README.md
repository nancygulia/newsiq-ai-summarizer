# NewsIQ — Smart News Summarizer

> Fetch live news headlines and generate instant smart summaries using a custom-built NLP engine.

Built with **React + Vite + Custom NLP Algorithm + RSS Feeds**

---

## Features

- Live news from 4 categories: Tech, India, World, Science
- Click any article to expand and read more
- Hit **Smart Summarize** — custom NLP engine extracts the 3 most informative sentences
- No external AI API — summarizer is built from scratch in JavaScript
- Fully responsive grid layout
- Dark editorial UI

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | CSS Modules |
| News Data | RSS Feeds via rss2json API |
| Summarizer | Custom TF-IDF NLP (pure JavaScript) |

---

## Project Structure

```
newsiq/
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
├── README.md
└── src/
    ├── main.jsx             # React entry point
    ├── App.jsx              # Root component with tabs + feed
    ├── App.module.css       # App styles
    ├── config.js            # Feed URLs
    ├── api.js               # fetchFeed() + summarizeArticle() NLP engine
    └── components/
        ├── NewsCard.jsx          # Article card component
        └── NewsCard.module.css   # Card styles
```

---

## Getting Started

```bash
git clone https://github.com/your-username/newsiq-ai-summarizer
cd newsiq-ai-summarizer
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## How the NLP Summarizer Works

Built from scratch — no external API:

```
Raw article text
      ↓
Split into sentences
      ↓
Tokenize + remove stop words
      ↓
Build word frequency map (TF-IDF inspired)
      ↓
Score each sentence by avg word frequency
      ↓
Pick top 3 highest-scoring sentences
      ↓
Return in original order → Clean summary
```

This is called **Extractive Summarization** — a real NLP technique used in production systems.

---

## What I Learned

- Fetching and parsing live RSS data from external APIs
- Building a TF-IDF inspired NLP algorithm from scratch in JavaScript
- React state management (useState, useEffect)
- CSS Modules for scoped component styling
- Error handling and loading states in React

---

## Author

**Nancy Gulia** — B.Tech Computer Science (IoT)

---

## License

MIT
