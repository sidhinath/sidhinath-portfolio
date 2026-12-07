<!-- Header banner -->
<p align="center">
  <img
    src="https://capsule-render.vercel.app/api?type=waving&color=0:020617,100:06b6d4&height=210&section=header&text=Sidhinath%20Kumar&fontSize=48&fontColor=ffffff&fontAlignY=38&desc=Full%20Stack%20Developer%20%7C%20Java%20%26%20GenAI%20Enthusiast&descAlignY=60&descSize=18"
    alt="Sidhinath Kumar — Full Stack Developer | Java & GenAI Enthusiast"
  />
</p>

<p align="center">
  A modern, responsive, and accessible developer portfolio built with React, Vite, and Tailwind CSS.
</p>

<!-- Tech stack badges -->
<p align="center">
  <img src="https://img.shields.io/badge/React-0F172A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/JavaScript-0F172A?style=flat-square&logo=javascript&logoColor=F7DF1E" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Vite-0F172A?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-0F172A?style=flat-square&logo=nodedotjs&logoColor=5FA04E" alt="Node.js" />
  <img src="https://img.shields.io/badge/Vercel-0F172A?style=flat-square&logo=vercel&logoColor=FFFFFF" alt="Vercel" />
</p>

---

## Live Demo

> **Live Demo:** [Add Your Live Vercel URL]

![Portfolio Preview](./preview.png)

---

## About

This portfolio showcases my work as a **Full Stack Developer** and Computer Science Engineering student. It features a dark slate theme with cyan/blue accents, generous typography, smooth scrolling, and motion that respects the user's reduced-motion preference.

The site includes eight connected sections: Home, About, Technical Skills, Projects, Certifications & Achievements, Experience, Education, and Contact.

---

## Key Features

- **Fully responsive design** — tested from 320px phones through large desktop screens, with a collapsible mobile navigation menu and no horizontal overflow.
- **Accessible dark-mode UI** — semantic landmarks, a skip link, visible focus rings, keyboard-friendly navigation, ARIA labels on interactive elements, and `prefers-reduced-motion` support.
- **Dynamic project & certification data arrays** — edit `src/data/projectsData.js` or `src/data/certificationsData.js` and the UI updates automatically.
- **One-click PDF resume download** — serves `Sidhinath_Kumar_Resume.pdf` from the `public/` folder with a dedicated preview action.
- **Contact experience** — one-click copy-email button, `mailto:` link, and a validated Name / Email / Message form that works on mobile and desktop.
- **SEO-ready head** — descriptive title, meta description, Open Graph and Twitter tags, viewport settings, and Person JSON-LD structured data.

---

## Featured Projects

| Project | Description | Tech Stack | Links |
| --- | --- | --- | --- |
| **TrustBreak AI** | Multi-modal scam defense platform for phishing, smishing, quishing, and deepfake calls. | React, Node.js, Groq, Gemini, Supabase | [GitHub Repository](https://github.com) |
| **MacroMatch** | Food-substitute finder that recommends nutritionally similar local alternatives. | Python, FastAPI, Streamlit, Pandas, NumPy, Claude API | [GitHub Repository](https://github.com) |

---

## Tech Stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, Tailwind CSS 3, Vite |
| Language | JavaScript (ES2022+), HTML, CSS |
| Backend / Interests | Node.js, REST APIs, Java, MongoDB |
| Tooling | Git, GitHub, VS Code, PostCSS, Autoprefixer |
| Deployment | Vercel |

---

## Project Structure

```text
sidhi-portfolio/
├── public/
│   ├── favicon.svg
│   └── Sidhinath_Kumar_Resume.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── CertificationsAchievements.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeader.jsx
│   │   └── Icons.jsx
│   ├── data/
│   │   ├── projectsData.js
│   │   ├── certificationsData.js
│   │   ├── experienceData.js
│   │   ├── educationData.js
│   │   └── contactData.js
│   ├── utils/
│   │   └── placeholders.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Local Setup

```bash
git clone https://github.com[Add-Repo-Name].git
cd [Add-Repo-Name]
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

---

## Editing Content

All editable content lives in `src/data/`:

| File | Purpose |
| --- | --- |
| `projectsData.js` | Project names, descriptions, technologies, features, and links |
| `certificationsData.js` | Certifications and achievements |
| `experienceData.js` | Hackathon and internship experience |
| `educationData.js` | Degrees, colleges, and timelines |
| `contactData.js` | Email, GitHub, LinkedIn, and resume links |

Placeholders use `[Bracketed Text]`. Replace them before publishing. Placeholder links resolve harmlessly to the relevant section instead of a broken URL.

---

## Contact

<p>
  <a href="mailto:kumarsidhinath123@gmail.com">
    <img src="https://img.shields.io/badge/Email-kumarsidhinath123%40gmail.com-0F172A?style=flat-square&logo=gmail&logoColor=EA4335" alt="Email Sidhinath Kumar" />
  </a>
  <a href="https://linkedin.com">
    <img src="https://img.shields.io/badge/LinkedIn-0F172A?style=flat-square&logo=linkedin&logoColor=0A66C2" alt="LinkedIn" />
  </a>
  <a href="https://github.com">
    <img src="https://img.shields.io/badge/GitHub-0F172A?style=flat-square&logo=github&logoColor=FFFFFF" alt="GitHub" />
  </a>
</p>

- **Email:** [kumarsidhinath123@gmail.com](mailto:kumarsidhinath123@gmail.com)
- **GitHub:** [https://github.com/sidhinath](https://github.com/sidhinath)
- **LinkedIn:** [Add LinkedIn Profile URL](https://linkedin.com)
- **Resume:** [Sidhinath_Kumar_Resume.pdf](./public/Sidhinath_Kumar_Resume.pdf)

---

<p align="center">
  Built with React, Tailwind CSS, and a lot of curiosity.
</p>
