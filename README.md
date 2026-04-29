<div align="center">

<img src="https://img.shields.io/badge/-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
<img src="https://img.shields.io/badge/-No_Backend_Required-00ff88?style=for-the-badge" />
<img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />

<br/><br/>

# ⚡ Hurl — API Tester

**A lightweight Postman-style API client built entirely in React + Vite.**
Send HTTP requests, inspect responses, manage collections, and track history — all in the browser. No backend, no sign-up, no install.

[🚀 Live Demo](#) · [🐛 Report Bug](../../issues) · [✨ Request Feature](../../issues)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🚀 **Send HTTP Requests** | GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS |
| 🔑 **Authentication** | Bearer token, Basic auth, API key header |
| 📋 **Headers Editor** | Add, toggle, and remove request headers |
| 🔍 **Query Params** | Visual key-value editor auto-appended to the URL |
| 📦 **Request Body** | JSON, plain text, form-data, and XML body types |
| 🎨 **Syntax Highlighting** | JSON responses with color-coded keys, strings, numbers |
| 📊 **Response Metadata** | Status code, duration, response size |
| 📁 **Collections** | Save requests into named collections with full CRUD |
| 🕓 **History** | Last 50 requests auto-saved and reloadable |
| 💾 **Persistent Storage** | Everything saved in localStorage |
| 📋 **Copy Response** | One-click copy of response body |
| 🔄 **Format JSON** | Auto-format JSON body with one click |
| 🖱️ **Right-click Menus** | Context menus for collections and requests |

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI components and state |
| **Vite 5** | Dev server and build tool |
| **Fetch API** | Native browser HTTP client |
| **localStorage** | Persistent collections and history |
| **JetBrains Mono** | Monospace code font |
| **Geist** | UI typography |

No external UI libraries. No chart libraries. Zero backend. Pure React.

---

## 📁 Project Structure

```
api-tester/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Collections tree + history list
│   │   ├── RequestBar.jsx       # Method selector + URL + Send button
│   │   ├── RequestTabs.jsx      # Params / Headers / Body / Auth tabs
│   │   ├── KeyValueEditor.jsx   # Reusable key-value row editor
│   │   └── ResponsePanel.jsx    # Status bar + body + headers viewer
│   │
│   ├── hooks/
│   │   ├── useCollections.js    # Collections CRUD with localStorage
│   │   ├── useHistory.js        # Request history with localStorage
│   │   └── useSendRequest.js    # Core fetch logic with timing
│   │
│   ├── utils/
│   │   ├── constants.js         # HTTP methods, colors, defaults
│   │   └── formatter.js         # JSON highlight, size, duration
│   │
│   ├── styles/
│   │   └── globals.css          # Industrial terminal design system
│   │
│   ├── App.jsx                  # Root layout and state orchestration
│   └── main.jsx                 # React entry point
│
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- npm (comes with Node.js)

### Run locally

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/api-tester.git
cd api-tester

# 2. Install
npm install

# 3. Start
npm run dev
```

Open **http://localhost:5173** — no setup needed, works immediately! 🎉

A "Demo Requests" collection is pre-loaded with 4 sample requests pointing at [JSONPlaceholder](https://jsonplaceholder.typicode.com) so you can start testing right away.

---

## ⚠️ CORS Note

This app sends requests directly from the browser. Some APIs block this with CORS headers. To test any API:
- Use **public APIs** (JSONPlaceholder, Open-Meteo, etc.)
- Or run a local server that has CORS enabled
- Or use a CORS proxy like `https://corsproxy.io/?` prepended to the URL

---

## 🌐 Deploy

```bash
npm run build
# deploy dist/ to Vercel, Netlify, or GitHub Pages
```

For Vercel: push to GitHub → import → deploy (auto-detected as Vite).

---

## 📄 License

MIT — see [LICENSE](./LICENSE) for details.

---

<div align="center">

**⭐ Star this repo if it helped you!**

Built with React · No backend required

</div>
