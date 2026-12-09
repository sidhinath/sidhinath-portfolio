<p align="center">
  <img
    src="https://capsule-render.vercel.app/api?type=waving&color=0:020617,100:06b6d4&height=210&section=header&text=Sidhinath%20Kumar&fontSize=48&fontColor=ffffff&fontAlignY=38&desc=Full%20Stack%20Developer%20%7C%20Java%20%26%20GenAI%20Enthusiast&descAlignY=60&descSize=18"
    alt="Sidhinath Kumar — Full Stack Developer | Java & GenAI Enthusiast"
  />
</p>

<h3 align="center">
  <a href="https://sidhinath-portfolio.vercel.app">🚀 View Live Portfolio → https://sidhinath-portfolio.vercel.app</a>
</h3>

<p align="center">
  A modern, responsive, and accessible developer portfolio built with React, Vite, and Tailwind CSS.
</p>

<p align="center">
  <a href="https://sidhinath-portfolio.vercel.app">
    <img src="https://img.shields.io/badge/Live_Portfolio-020617?style=flat-square&logo=vercel&logoColor=06B6D4" alt="Live Portfolio" />
  </a>
  <img src="https://img.shields.io/badge/React-0F172A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-0F172A?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite" />
  <img src="https://img.shields.io/badge/Vercel-0F172A?style=flat-square&logo=vercel&logoColor=FFFFFF" alt="Vercel" />
</p>

---

## Live Demo

**Live Portfolio:** [https://sidhinath-portfolio.vercel.app](https://sidhinath-portfolio.vercel.app)

![Portfolio Preview](./preview.png)

---

## About

This portfolio showcases my work as a **Full Stack Developer** and Computer Science Engineering student. It features a dark slate theme with cyan/blue accents, clear typography, smooth scrolling, and motion that respects the user's reduced-motion preference.

The site includes eight connected sections: Home, About, Technical Skills, Projects, Certifications & Achievements, Experience, Education, and Contact.

---

## Key Features

- **Responsive design** — tested from 320px phones through large desktop screens, with a collapsible mobile navigation menu and no horizontal overflow.
- **Accessible dark-mode UI** — semantic landmarks, a skip link, visible focus rings, keyboard-friendly navigation, ARIA labels, and `prefers-reduced-motion` support.
- **Dynamic data arrays** — edit projects, certifications, experience, and education in `src/data/` without touching UI components.
- **Smooth Scroll Reveal Animations** — a dependency-free `ScrollReveal` wrapper built on `IntersectionObserver` fades and slides sections, project cards, skill groups, and timeline items into view with staggered delays, one-time triggers, and full `prefers-reduced-motion` support.
- **Hero portrait card** — a 5:4 profile photo with a cyan border and rounded corners, framed to keep the full scene visible without any text overlay.
- **One-click PDF resume** — preview or download `Sidhinath_Kumar_Resume.pdf` from the `public/` folder.
- **Functional Contact Form (powered by Web3Forms)** — validated Name / Email / Message fields with a "Sending..." state, accessible green success / red error feedback, and automatic field reset after a successful submission, alongside a one-click copy-email button and `mailto:` link.
- **SEO-ready** — descriptive title, meta description, Open Graph and Twitter tags, viewport settings, and Person JSON-LD.

---

## Tech Stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, Tailwind CSS 3 |
| Contact Form | Web3Forms |
| Language | JavaScript, HTML, CSS |
| Backend / Interests | Node.js, REST APIs, Java, MongoDB |
| Build Tool | Vite |
| Deployment | Vercel |
| Tooling | Git, GitHub, VS Code, PostCSS, Autoprefixer |

---

## Featured Projects

| Project | Description | Tech Stack | Links |
| --- | --- | --- | --- |
| **TrustBreak AI** | Multi-modal scam defense platform for phishing, smishing, quishing, and deepfake calls. | React, Node.js, Groq, Gemini, Supabase | [GitHub Repository](https://github.com/sidhinath/trust-break-ai.git) · [Live Demo](https://trust-break-ai.vercel.app) |
| **MacroMatch** | Real-time food-substitute finder with live city store availability, 48-hour Supabase hybrid caching, deterministic weighted Euclidean macro matching, and 14 automated Pytest suites. | Python, FastAPI, Streamlit, Supabase, Pandas/NumPy, Pytest | [GitHub Repository](https://github.com/sidhinath/Macro_match.git) · [Live Demo](https://macromatchgit-8qnnjnxumw4sjopvkcpttz.streamlit.app/) |
| **Weather Forecast** | Real-time climate and air quality dashboard with 0–500 US AQI tracking and voice city search. | React, Vite, Material UI, Open-Meteo API, Web Speech API | [GitHub Repository](https://github.com/sidhinath/sapphire-iq-1-weather-project.git) · [Live Demo](https://sapphire-iq-1-weather-project.vercel.app) |
| **BolBindaas** | Cross-platform Hinglish-to-English AI writing workspace with 5 tones, voice I/O, and Android APK support. | Python, JavaScript, HTML5/CSS3, Groq API, Gemini API, Capacitor, Web Speech API | [GitHub Repository](https://github.com/sidhinath/Bol_Bindaas_project) · [Live Demo](https://bol-bindaas-project.onrender.com) |

---

## Local Setup

### Prerequisites

- Node.js 18 or newer
- npm

### Run Locally

```bash
git clone https://github.com/sidhinath/sidhinath-portfolio.git
cd sidhinath-portfolio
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

## Project Structure

```text
sidhi-portfolio/
├── public/
│   ├── favicon.svg
│   ├── profile3.jpeg
│   └── Sidhinath_Kumar_Resume.pdf
├── src/
│   ├── components/
│   ├── data/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── package.json
```

### Editing Content

All editable content lives in `src/data/`:

| File | Purpose |
| --- | --- |
| `projectsData.js` | Projects, technologies, features, and links |
| `certificationsData.js` | Certifications and achievements |
| `experienceData.js` | Hackathon and internship experience |
| `educationData.js` | Degrees, colleges, and timelines |
| `contactData.js` | Email, GitHub, LinkedIn, and resume links |

The contact form submits to Web3Forms using the access key defined in `src/components/Contact.jsx`. Update `WEB3FORMS_ACCESS_KEY` there if the destination email changes.

---

## Contact

<p>
  <a href="https://sidhinath-portfolio.vercel.app">
    <img src="https://img.shields.io/badge/Live_Portfolio-020617?style=flat-square&logo=vercel&logoColor=06B6D4" alt="Live Portfolio" />
  </a>
  <a href="mailto:kumarsidhinath123@gmail.com">
    <img src="https://img.shields.io/badge/Email-kumarsidhinath123%40gmail.com-0F172A?style=flat-square&logo=gmail&logoColor=EA4335" alt="Email Sidhinath Kumar" />
  </a>
  <a href="https://github.com">
    <img src="https://img.shields.io/badge/GitHub-0F172A?style=flat-square&logo=github&logoColor=FFFFFF" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/sidhinath-kumar-3617812a8/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/LinkedIn-0F172A?style=flat-square&logo=linkedin&logoColor=0A66C2" alt="LinkedIn" />
  </a>
</p>

- **Live Portfolio:** [https://sidhinath-portfolio.vercel.app](https://sidhinath-portfolio.vercel.app)
- **Email:** [kumarsidhinath123@gmail.com](mailto:kumarsidhinath123@gmail.com)
- **GitHub:** [https://github.com](https://github.com)
- **LinkedIn:** [linkedin.com/in/sidhinath-kumar-3617812a8](https://www.linkedin.com/in/sidhinath-kumar-3617812a8/)

---

<p align="center">
  Built with React, Tailwind CSS, and a lot of curiosity.
</p>
