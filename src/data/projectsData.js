// Add, remove, or edit projects here — the Projects UI reads this file automatically.
const projectsData = [
  {
    id: 1,
    name: "TrustBreak AI",
    period: "March 2026 – June 2026",
    image: "/trustbreak-image.png",
    description:
      "Detects scams across messages, links, QR codes, and calls. Gives a clear threat score with simple safety advice.",
    technologies: ["React", "Node.js", "Groq", "Gemini", "Supabase"],
    features: [
      "Scans SMS, links, QR codes, and voice for scams.",
      "Shows a 0-100 threat score with plain-language explanations.",
      "Includes bilingual safety mode with voice read-aloud support.",
    ],
    githubUrl: "https://github.com/sidhinath/trust-break-ai.git",
    liveDemoUrl: "https://trust-break-ai.vercel.app",
  },
  {
    id: 2,
    name: "MacroMatch",
    period: "September 2026 – November 2026",
    image: "/macromatch-preview.png",
    description:
      "Real-time nutrition search across Open Food Facts and USDA APIs, with live city store availability. Uses 48-hour Supabase hybrid caching and deterministic weighted Euclidean macro matching, and is validated by 14 automated Pytest suites.",
    technologies: ["Python", "FastAPI", "Streamlit", "Supabase", "Pandas/NumPy", "Pytest"],
    features: [
      "Ranks the top 3 closest local food substitutes instantly.",
      "Filters matches by diet preferences and allergens.",
      "Explains each recommendation in simple, clear language.",
    ],
    githubUrl: "https://github.com/sidhinath/Macro_match.git",
    liveDemoUrl: "https://macromatchgit-8qnnjnxumw4sjopvkcpttz.streamlit.app/",
  },
  {
    id: 3,
    name: "Weather Forecast – Real-Time Climate & Air Quality Dashboard",
    period: "December 2026",
    image: "/weather-preview.png",
    description:
      "Shows real-time weather and air quality for any city. Includes voice search, forecasts, and easy city comparison.",
    technologies: ["React", "Vite", "Material UI", "Open-Meteo API", "Web Speech API"],
    features: [
      "Live weather, forecasts, and US AQI in one view.",
      "Voice search, GPS location, and saved recent cities.",
      "Compare two cities and switch Celsius/Fahrenheit instantly.",
    ],
    githubUrl: "https://github.com/sidhinath/sapphire-iq-1-weather-project.git",
    liveDemoUrl: "https://sapphire-iq-1-weather-project.vercel.app",
  },
  {
    id: 4,
    name: "BolBindaas – Hinglish to English AI Translator",
    period: "November 2026",
    image: "/bol-bindas-image.png",
    description:
      "Turns casual Hinglish into clear, natural English in one click. Works on web and Android with multiple tones.",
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
      "Translates Hinglish to polished English in five tones.",
      "Supports voice input and spoken English playback.",
      "Works on web and Android with smart AI fallback.",
    ],
    githubUrl: "https://github.com/sidhinath/Bol_Bindaas_project",
    liveDemoUrl: "https://bol-bindaas-project.onrender.com",
  },
];

export default projectsData;
