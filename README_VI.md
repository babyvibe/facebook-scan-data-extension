# 🛡️ Facebook Scan Data

### Tiện ích mở rộng trình duyệt mạnh mẽ để quét, thu thập và xuất dữ liệu Facebook hiệu quả

<div align="center">

[![Angular](https://img.shields.io/badge/Angular-red)](https://angular.io)
[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue)](https://developer.chrome.com/docs/extensions/)
[![TypeScript](https://img.shields.io/badge/TypeScript-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-38bdf8)](https://tailwindcss.com/)
[![Version](https://img.shields.io/badge/Version-2.0.0-green)]()

</div>

---

<div align="center">

🌐 **Ngôn ngữ / Language:**&nbsp;&nbsp;
🇺🇸 [English](README.md) &nbsp;|&nbsp;
🇻🇳 **Tiếng Việt**

</div>

---

> ⚠️ **Tuyên bố miễn trách**: Công cụ này được thiết kế phục vụ mục đích nghiên cứu & marketing hợp pháp. Vui lòng tuân thủ [Điều khoản dịch vụ của Facebook](https://www.facebook.com/terms.php) khi sử dụng.

---

## 📋 Mục lục

- [✨ Tính năng chính](#-tính-năng-chính)
- [🏗 Kiến trúc & Luồng hoạt động](#-kiến-trúc--luồng-hoạt-động)
- [🚀 Cài đặt & Build](#-cài-đặt--build)
- [🧩 Tech Stack](#-tech-stack)
- [📁 Cấu trúc thư mục](#-cấu-trúc-thư-mục)

---

## ✨ Tính năng chính

### 🔍 Scan — Thu thập dữ liệu

| Tính năng | Mô tả |
|---|---|
| **Scan Group Members** | Quét toàn bộ thành viên trong một group |
| **Scan Group by Keyword** | Tìm kiếm & quét group theo từ khóa |
| **Scan Fanpage Followers** | Quét danh sách người theo dõi fanpage |
| **Scan Fanpage Following** | Quét danh sách fanpage đang theo dõi |
| **Scan Fanpage by Keyword** | Tìm kiếm & quét fanpage theo từ khóa |
| **Scan Post Comments** | Quét toàn bộ comment của một bài viết |
| **Scan Post Reactions** | Quét toàn bộ reaction của một bài viết |
| **Scan Post by Keyword** | Tìm kiếm bài viết theo từ khóa |

### 🛠 Tools — Công cụ hỗ trợ

| Công cụ | Mô tả |
|---|---|
| **Find UID** | Tìm Facebook User ID từ URL profile/fanpage/group |

### 📤 Export dữ liệu

- Xuất ra file **Excel (.xlsx)** với nhiều sheet
- Dữ liệu bao gồm: tên, UID, avatar, link profile, v.v.

---

## 🏗 Kiến trúc & Luồng hoạt động

### Tổng quan kiến trúc

```
┌─────────────────────────────────────────────┐
│           Angular App (Frontend)             │
│   - Giao diện người dùng (Tailwind + Mat)    │
│   - Quản lý trạng thái scan & export        │
└──────────────┬──────────────────────────────┘
               │ chrome.runtime.sendMessage / onMessage
┌──────────────▼──────────────────────────────┐
│      ChatCore Engine (Background Worker)     │
│   - Điều phối các tác vụ scan               │
│   - Quản lý queue & retry logic             │
│   - Gọi Facebook GraphQL API               │
└──────────────┬──────────────────────────────┘
               │ HTTP Request (Cookie-based Auth)
┌──────────────▼──────────────────────────────┐
│         Facebook GraphQL API Server          │
│   - Trả về dữ liệu JSON (edges/nodes)       │
└─────────────────────────────────────────────┘
```

### Luồng scan

```
Người dùng nhập URL / Keyword
  → Frontend gửi message tới Background Worker
  → Background Worker gọi Facebook API (phân trang qua cursor)
  → Kết quả stream về Frontend theo thời gian thực
  → Người dùng xuất file Excel
```

### Cơ chế xác thực

Extension sử dụng **cookie phiên đăng nhập Facebook** hiện có trong trình duyệt — không yêu cầu đăng nhập bên trong extension.

---

## 🚀 Cài đặt & Build

### Yêu cầu

```
Node.js >= 18 | npm >= 9 | Chrome >= 100
```

### Cài đặt & Build

```bash
git clone <repo-url>
cd facebook-scan-data-extension
npm install

npm run dev        # Build development
npm run build      # Build production
npm run build:bg   # Build riêng background worker
```

### Load vào Chrome

1. Mở `chrome://extensions/` → bật **Developer mode**
2. Nhấn **Load unpacked** → chọn `dist/tool/`
3. Extension sẵn sàng sử dụng ✅

### Sử dụng

1. Đăng nhập Facebook trên trình duyệt
2. Mở extension → chọn tính năng cần dùng
3. Nhập URL Facebook hoặc từ khóa → **Start Scan**
4. **Export Excel** để tải dữ liệu

---

## 🧩 Tech Stack

| Layer | Công nghệ |
|---|---|
| Frontend | Angular + Tailwind CSS + Angular Material |
| Background | TypeScript + Webpack (Service Worker) |
| Extension | Chrome Manifest v3 |
| Export | SheetJS (xlsx) |
| Storage | chrome.storage.local |

---

## 📁 Cấu trúc thư mục

```
src/
├── app/
│   ├── core/          # Layout, services, config
│   └── modules/
│       ├── scan/      # Group, Fanpage, Post
│       ├── tool/      # Find UID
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

