// src/App.js
import React, { useState, useMemo } from "react";

// Your fake “database” of articles
const ARTICLES = [
  {
    id: 1,
    title: "Understanding the difference between grid-template and grid-auto",
    date: "Oct 09, 2018",
    body:
      "With all the new properties related to CSS Grid Layout, one of the distinctions that always confused me was the difference between the grid-template-* and grid-auto-* properties."
  },
  {
    id: 2,
    title: "Recreating the GitHub Contribution Graph with CSS Grid",
    date: "Jul 20, 2019",
    body:
      "In this article we will rebuild the GitHub contribution graph using only CSS Grid layout and a bit of JavaScript."
  },
  {
    id: 3,
    title: "A quick introduction to Flexbox",
    date: "Jan 01, 2018",
    body:
      "Flexbox is a powerful layout mode in CSS3. In this guide we will cover the basic properties and how to build responsive layouts."
  }
  // add a few more articles if you want
];

// helper to highlight matches
function highlight(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, "ig"); // case-insensitive
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i}>{part}</mark>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function App() {
  const [query, setQuery] = useState("");

  // filter articles based on query
  const filtered = useMemo(() => {
    if (!query) return ARTICLES;
    const q = query.toLowerCase();
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="app">
      <h1>Search</h1>

      <input
        className="search-input"
        type="text"
        placeholder="Type a keyword..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <p className="count">
        {filtered.length} {filtered.length === 1 ? "post" : "posts"} were found.
      </p>

      <div className="results">
        {filtered.map((article) => (
          <article key={article.id} className="card">
            <h2>{highlight(article.title, query)}</h2>
            <p className="date">{article.date}</p>
            <p className="body">{highlight(article.body, query)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default App;
