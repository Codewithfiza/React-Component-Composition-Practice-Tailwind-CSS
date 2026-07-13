# React Component Composition Practice — Tailwind CSS

A small React + Tailwind CSS practice project focused on **component composition** and **props drilling** — taking a single UI design and breaking it down into smaller, reusable components that pass data down through multiple levels.

---

## 🎯 Purpose

This isn't primarily a UI/UX exercise — it's a React fundamentals exercise. The goal was to practice:

- Breaking a page into smaller, isolated components instead of one large one
- Passing data (props) from a parent component down through several layers of children
- Structuring a component tree that mirrors the actual UI hierarchy

---

## 🛠️ Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **Remix Icon** — icon library used instead of hardcoded SVGs

---

## 🧩 Component Structure

```
App
 └── Section1
      ├── LeftContent
      │    ├── LeftText
      │    └── Arrow
      └── RightCard
           └── RightCardContent
```

User/card data is defined once in `App.jsx` and passed down as props through each layer of the tree, rather than being duplicated or fetched separately in child components.

---

## ✨ Features

- Dynamic data passed via props across multiple nested components
- Reusable card component rendered from an array of data
- Horizontally scrollable card section
- Icons via Remix Icon

---

## ⚠️ Known Limitations

- **Not responsive yet.** The layout is currently built and tested for desktop only — mobile and tablet breakpoints have not been implemented. This is a planned next step, not an oversight.

---

## 🚀 Getting Started

```bash
git clone <your-repo-url>
cd tailwind-usage
npm install
npm run dev
```

---

## 📚 What I Learned

- How props flow from a top-level parent down through several nested children
- How to decide where to "split" a UI into separate components
- Practical use of Tailwind utility classes for layout and spacing

---

