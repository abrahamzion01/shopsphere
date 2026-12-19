# 🛍️ ShopSphere — Responsive E-Commerce Landing Page

A modern, responsive landing page for an e-commerce store, built with **HTML**, **CSS**, **Bootstrap 5**, and **vanilla JavaScript**.

![Bootstrap 5](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- **Fully responsive** — mobile-first layout with a collapsible hamburger navbar
- **Product catalog** — products rendered dynamically from a JavaScript array
- **Category filtering** — All / Electronics / Fashion / Home & Living
- **Working shopping cart** — live badge count, offcanvas drawer with +/− quantity controls, running total, and a demo checkout flow
- **Dark mode toggle** — theme preference saved in `localStorage`
- **Newsletter form validation** — vanilla JS validation with inline errors for name, email, and terms
- **Toast notifications** & **scroll-to-top button**
- **Accessible** — semantic HTML, ARIA labels, keyboard-friendly controls

---

## 🚀 Tech Stack

| Layer      | Technology                         |
| ---------- | ---------------------------------- |
| Markup     | Semantic HTML5                     |
| Styles     | Bootstrap 5.3 (CDN) + custom CSS   |
| Icons      | Bootstrap Icons                    |
| Fonts      | Google Fonts (Inter)               |
| Interactivity | Vanilla JavaScript (no frameworks) |

---

## 🛠️ Getting Started Locally

Simply open `index.html` in any modern browser — no build step required.

```bash
# Option A — open the file directly
xdg-open index.html

# Option B — serve with a local server
cd ecommerce-landing
python3 -m http.server 8000
# then visit http://localhost:8000
```

> ⚠️ The page loads Bootstrap styles and placeholder images from CDNs, so an internet connection is recommended.

---

## 🌐 Live Demo

Deployed with **Vercel** (auto-deploys on every push to `main`):

> 🔗 [https://shopsphere-rose-seven.vercel.app](https://shopsphere-rose-seven.vercel.app)

---

## 📁 Project Structure

```
ecommerce-landing/
├── index.html          # Page markup (navbar, hero, products, testimonials, contact, footer)
├── css/
│   └── style.css       # Custom styles + dark-mode refinements
└── js/
    └── script.js       # Products, cart, filters, theme, form validation, toasts
```

---

## 🧩 Key Interactions (Vanilla JS)

| Interaction        | Where in `script.js`             |
| ------------------ | -------------------------------- |
| Product rendering  | `renderProducts(filter)`         |
| Category filter    | `.filter-btn` click handlers     |
| Add to cart        | `addToCart(id)` + cart UI logic  |
| Dark mode          | `#themeToggle` click handler     |
| Form validation    | `#newsletterForm` submit handler |
| Scroll to top      | `#scrollTopBtn` + `scroll` event |

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ by [abrahamzion01](https://github.com/abrahamzion01)
