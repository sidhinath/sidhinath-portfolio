// Add, remove, or edit projects here — the Projects UI reads this file automatically.
// Replace every [bracketed] placeholder with real content before publishing.
const projectsData = [
  {
    id: 1,
    name: "TrustBreak AI",
    period: "March 2026 – June 2026",
    description:
      "Built a multi-modal scam defense platform (SMS, links, QR codes, screenshots, voice) to detect phishing, smishing, quishing, and deepfake calls with a 0–100 threat score and plain-language explanations.",
    technologies: ["React", "Node.js", "Groq", "Gemini", "Supabase"],
    features: [
      "Designed a centralized AI router with Groq and Gemini fallback chains",
      "24-hour SHA-256 deduplication cache",
      "Bilingual (English/Hindi) Senior Safety Mode PWA with voice read-aloud & offline caching",
      "Chrome Manifest V3 extension deployed on Vercel with a Supabase-backed live community threat feed",
    ],
    githubUrl: "https://github.com/sidhinath/trust-break-ai.git",
    liveDemoUrl: "https://trust-break-ai.vercel.app",
  },
  {
    id: 2,
    name: "MacroMatch",
    period: "September 2026 – November 2026",
    description:
      "Built a food-substitute finder that recommends the three nutritionally closest local alternatives for a product in a destination city, respecting diet rules and allergens.",
    technologies: ["Python", "FastAPI", "Streamlit", "Pandas", "NumPy", "Claude API"],
    features: [
      "Nearest-neighbour matching engine using weighted Euclidean distance over min-max normalized macros across 30 products and 14 cities",
      "FastAPI backend and Streamlit UI with LLM explanations (deterministic fallback)",
      "Tested with pytest and deployed on Render and Streamlit Cloud",
    ],
    githubUrl: "https://github.com/sidhinath/Macro_match.git",
    liveDemoUrl: "https://macromatchgit-8qnnjnxumw4sjopvkcpttz.streamlit.app/",
  },
  {
    id: 3,
    name: "Weather Forecast — Real-Time Climate & Air Quality Dashboard",
    period: "December 2026",
    description:
      "A fast, responsive Bento glassmorphism weather and air quality dashboard combining Open-Meteo, OpenStreetMap Nominatim, OpenWeatherMap, and the Web Speech API for real-time climate insights and 0–500 US AQI tracking.",
    technologies: ["React", "Vite", "Material UI", "Open-Meteo API", "Web Speech API"],
    features: [
      "Indian-English phonetic spell-correction with Damerau-Levenshtein ranking & Nominatim fallback for regional town resolution",
      "Hands-free Web Speech API voice city search, one-click GPS geolocation, and manageable localStorage search history",
      "Live 0–500 US AQI & PM2.5/PM10 meter with color-coded health badges and dynamic weather advisory banners",
      "Side-by-side city comparison view, 3-hour forecasts, and instant °C/°F unit switching",
    ],
    githubUrl: "https://github.com/sidhinath/sapphire-iq-1-weather-project.git",
    liveDemoUrl: "https://sapphire-iq-1-weather-project.vercel.app",
  },
  {
    id: 4,
    name: "BolBindaas — Hinglish to English AI Translator",
    period: "November 2026",
    description:
      "A cross-platform web and Android writing workspace that converts casual Hinglish (Roman Hindi) thoughts into polished, natural English across 5 customizable tones while preserving original meaning and emotion.",
    technologies: [
      "Python",
      "JavaScript",
      "HTML5/CSS3",
      "Groq API",
      "Gemini API",
      "Capacitor",
      "Web Speech API",
    ],
    features: [
      "Multi-provider AI routing with automatic fallback (Groq -> Gemini -> OpenAI -> OpenRouter) and 5 one-click tone pills (Casual, Professional, Polite, Direct, Empathetic)",
      "Hindi (hi-IN) voice-to-text input via Web Speech API and English (en-US) text-to-speech playback",
      "Cross-platform support with a responsive split-pane web app deployed on Render and a native Android APK built via Capacitor",
      "Backed by 71 automated unit/integration tests across Python and Node.js",
    ],
    githubUrl: "https://github.com/sidhinath/Bol_Bindaas_project",
    liveDemoUrl: "https://bol-bindaas-project.onrender.com",
  },
];

export default projectsData;
