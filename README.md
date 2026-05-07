# Velvit — React Developer Portfolio Template

A clean, modern, and fully customizable React portfolio template built for developers who want to make a strong first impression. Powered by **Vite**, **Tailwind CSS**, and **Framer Motion** for buttery-smooth animations.

🔗 **Live Demo:** [react-portfolio-template-velvit.vercel.app](https://react-portfolio-template-velvit.vercel.app)

---

## ✨ Features

- ⚡ Built with **React 19** + **Vite 8** for blazing-fast performance
- 🎨 Styled with **Tailwind CSS v3** — fully responsive, mobile-first
- 🎞️ Smooth animations powered by **Framer Motion**
- 📬 Working contact form via **Formspree** (no backend needed)
- 🔗 **React Router v7** with hash-link smooth scrolling
- 🖼️ Icon support with **Lucide React** + **React Icons**
- 🧹 ESLint configured out of the box
- 📦 Ready to deploy on **Vercel**, **Netlify**, or GitHub Pages

---

## 🛠️ Tech Stack

| Technology | Version |
|---|---|
| React | ^19.2.5 |
| Vite | ^8.0.10 |
| Tailwind CSS | ^3.4.19 |
| Framer Motion | ^12.38.0 |
| React Router DOM | ^7.15.0 |
| Formspree React | ^3.0.0 |
| Lucide React | ^1.14.0 |
| React Icons | ^5.6.0 |

---

## 📦 Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** v18 or higher → [Download](https://nodejs.org)
- **npm** v9+ (comes with Node.js) or **yarn**

---

## 🚀 Getting Started

### 1. Extract the ZIP

Unzip the downloaded file to your desired project folder:

```bash
unzip velvit-portfolio-template.zip -d my-portfolio
cd my-portfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Open your browser and visit: `http://localhost:5173`

---

## ✏️ Customization Guide

### Personal Info

Open `src/data/` (or the relevant config file) and update:

- Your **name**, **title**, and **bio**
- **Skills** and **tech stack**
- **Projects** — title, description, links, screenshots
- **Social links** — GitHub, LinkedIn, Twitter, etc.

### Contact Form (Formspree)

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form and copy your **Form ID**
3. In the project, find the contact component and replace the form endpoint:

```jsx
// Replace with your Formspree endpoint
const [state, handleSubmit] = useForm("YOUR_FORM_ID");
```

### Styling & Colors

Tailwind config is in `tailwind.config.js`. Customize your color palette, fonts, and breakpoints there.

---

## 🏗️ Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder — ready to deploy.

### Preview the Production Build Locally

```bash
npm run preview
```

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

Drag and drop the `dist/` folder into [netlify.com/drop](https://netlify.com/drop), or connect your GitHub repo for auto-deploys.

### Deploy to GitHub Pages

Install the gh-pages package and add deploy scripts to `package.json`:

```bash
npm install --save-dev gh-pages
```

```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Then run:

```bash
npm run deploy
```

---

## 📁 Project Structure

```
velvit-portfolio/
├── public/              # Static assets (favicon, og image, etc.)
├── src/
│   ├── assets/          # Images and media
│   ├── Components/
│   │   ├── ui/          # Reusable UI components
│   │   └── velvit/      # Portfolio sections and layouts
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility/helper functions
│   ├── App.jsx          # Main app component
│   ├── App.css
│   ├── index.css
│   └── main.jsx         # App entry point
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🐛 Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 5173
```

**Dependency issues?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build errors?**
```bash
npm run lint
```

---

## 📄 License

This template is sold under a **Commercial License**. See `LICENSE.md` for full terms.

---

## 💬 Support

If you have questions or run into issues, reach out via your Gumroad purchase page.