# 🛡️ Facebook Scan Data

### A powerful browser extension for scanning, collecting, and exporting Facebook data efficiently

<div align="center">

[![Angular](https://img.shields.io/badge/Angular-red)](https://angular.io)
[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue)](https://developer.chrome.com/docs/extensions/)
[![TypeScript](https://img.shields.io/badge/TypeScript-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-38bdf8)](https://tailwindcss.com/)
[![Version](https://img.shields.io/badge/Version-2.0.0-green)]()

</div>

---

<div align="center">

🌐 **Language:**&nbsp;&nbsp;
🇺🇸 **English** &nbsp;|&nbsp;
🇻🇳 [Tiếng Việt](README_VI.md)

</div>

---

> ⚠️ **Disclaimer**: This tool is designed for legitimate research & marketing purposes only. Please comply with [Facebook's Terms of Service](https://www.facebook.com/terms.php) when using this extension.

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🏗 Architecture & Data Flow](#-architecture--data-flow)
- [🚀 Installation & Build](#-installation--build)
- [🧩 Tech Stack](#-tech-stack)
- [📁 Project Structure](#-project-structure)

---

## ✨ Features

### 🔍 Scan — Data Collection

| Feature | Description |
|---|---|
| **Scan Group Members** | Collect all members of a Facebook group |
| **Scan Group by Keyword** | Search & collect groups matching a keyword |
| **Scan Fanpage Followers** | Collect all followers of a fanpage |
| **Scan Fanpage Following** | Collect all fanpages a page is following |
| **Scan Fanpage by Keyword** | Search & collect fanpages by keyword |
| **Scan Post Comments** | Collect all comments on a post |
| **Scan Post Reactions** | Collect all reactions on a post |
| **Scan Post by Keyword** | Search for posts by keyword |

### 🛠 Tools — Utilities

| Tool | Description |
|---|---|
| **Find UID** | Look up the Facebook User ID from any profile/fanpage/group URL |

### 📤 Data Export

- Export to **Excel (.xlsx)** with multiple organized sheets
- Exported fields include: name, UID, avatar, profile link, and more

---

## 🏗 Architecture & Data Flow

### System Architecture

```
┌─────────────────────────────────────────────┐
│           Angular App (Frontend)             │
│   - User interface (Tailwind + Material)     │
│   - Scan state management & data export     │
└──────────────┬──────────────────────────────┘
               │ chrome.runtime.sendMessage / onMessage
┌──────────────▼──────────────────────────────┐
│      ChatCore Engine (Background Worker)     │
│   - Orchestrates scan tasks                 │
│   - Manages queue & retry logic             │
│   - Calls Facebook GraphQL API              │
└──────────────┬──────────────────────────────┘
               │ HTTP Request (Cookie-based Auth)
┌──────────────▼──────────────────────────────┐
│         Facebook GraphQL API Server          │
│   - Returns JSON data (edges/nodes)         │
└─────────────────────────────────────────────┘
```

### Scan Flow

```
User enters URL / Keyword
  → Frontend sends message to Background Worker
  → Background Worker fetches Facebook API (paginated via cursor)
  → Results streamed back to Frontend in realtime
  → User exports to Excel
```

### Authentication

The extension uses **existing Facebook session cookies** in your browser — no login required inside the extension.

---

## 🚀 Installation & Build

### Requirements

```
Node.js >= 18 | npm >= 9 | Chrome >= 100
```

### Install & Build

```bash
git clone <repo-url>
cd facebook-scan-data-extension
npm install

npm run dev        # Development build
npm run build      # Production build
npm run build:bg   # Build background worker only
```

### Load into Chrome

1. Open `chrome://extensions/` → enable **Developer mode**
2. Click **Load unpacked** → select `dist/tool/`
3. Extension is ready ✅

### Usage

1. Log in to Facebook in your browser
2. Open the extension → select a feature
3. Enter a Facebook URL or keyword → **Start Scan**
4. **Export Excel** to download results

---

## 🧩 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Angular + Tailwind CSS + Angular Material |
| Background | TypeScript + Webpack (Service Worker) |
| Extension | Chrome Manifest v3 |
| Export | SheetJS (xlsx) |
| Storage | chrome.storage.local |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── core/          # Layout, services, config
│   └── modules/
│       ├── scan/      # Group, Fanpage, Post scanning
│       ├── tool/      # UID finder
│       └── home/      # Dashboard
├── assets/            # Fonts, images, JS libs
├── styles/            # SCSS & themes
├── background.ts      # ChatCore Engine (Service Worker)
└── manifest.json      # Chrome Extension manifest
```

---

<div align="center">

Made with ❤️ for the Facebook data research community

</div>
