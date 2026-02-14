<div align="center">

# ॐ Koyomi (暦)

### Ancient Indian Astronomy Star Chart Digitization Platform

**Ancient Wisdom Meets Modern Computing**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-gold?style=for-the-badge)](LICENSE)

<br />

<img src="https://img.shields.io/badge/Surya_Siddhanta-~400_CE-FFD700?style=flat-square" />
<img src="https://img.shields.io/badge/Aryabhatiya-499_CE-6A0DAD?style=flat-square" />
<img src="https://img.shields.io/badge/Siddhanta_Shiromani-1150_CE-4169E1?style=flat-square" />

</div>

---

## 📖 About

**Koyomi** (暦 — Japanese for "calendar") is a comprehensive web application that **digitally reconstructs ancient Indian astronomical knowledge**. It translates the mathematical algorithms found in classical Sanskrit texts into interactive, modern tools — allowing anyone to generate star charts, predict eclipses, calculate planetary positions, and compare ancient results against contemporary astronomical data.

Ancient Indian astronomers made extraordinary contributions to our understanding of the cosmos:

- **Aryabhata** (476–550 CE) proposed that the Earth rotates on its axis — centuries before Copernicus
- **Bhaskara II** (1114–1185 CE) applied early differential calculus to astronomical problems — 500 years before Newton
- **Surya Siddhanta** (~400 CE) described planetary orbits with remarkable precision using epicyclic models

Yet much of this knowledge remains locked in Sanskrit manuscripts, inaccessible to modern audiences. **Koyomi bridges that gap** by implementing these algorithms as live, interactive computations and placing them side-by-side with modern NASA data.

---

## 🎯 The Problem & Our Approach

<table>
<tr>
<td width="50%">

### ❌ The Problem

- Ancient astronomical methods are documented in Sanskrit texts that are difficult to access and interpret
- No interactive tools exist to run these historical algorithms and visualise their results
- It is hard to quantify how accurate ancient predictions were without side-by-side modern comparisons
- Traditional star chart formats (Nakshatras, Rashis) are not represented in mainstream astronomy software

</td>
<td width="50%">

### ✅ What Koyomi Does

- Implements algorithms from Surya Siddhanta, Aryabhatiya, and Siddhanta Shiromani as live computations
- Generates interactive star charts with all 27 Nakshatras, ecliptic overlays, and Sanskrit labels
- Predicts eclipses and planetary positions, then compares results against NASA / modern ephemeris data
- Provides an AI assistant (local Llama 3) to answer questions about Indian astronomy concepts

</td>
</tr>
</table>

---

## ✨ Features

### 🌟 Star Chart Generator
Interactive sky maps displaying the **27 Nakshatras**, ecliptic path, and traditional Sanskrit star names. Supports three projection types — **Stereographic**, **Orthographic**, and **Equidistant** — with configurable date, time, and observer location. Export charts as high-resolution PNG images.

### 🌑 Eclipse Predictor
Predict solar and lunar eclipses using algorithms from the **Aryabhatiya (499 CE)** and **Siddhanta Shiromani (1150 CE)**. Computes **Sthityardha** (स्थित्यर्ध — half-duration) and **Grasa** (ग्रास — magnitude). Aryabhata's method achieves accuracy within ~15 minutes; Bhaskara's refined method within ~9 minutes. Results are compared side-by-side with NASA predictions.

### 🪐 Planetary Calculator
Calculate mean and true positions of the **nine Grahas** — Sun (सूर्य), Moon (चन्द्र), Mercury (बुध), Venus (शुक्र), Mars (मंगल), Jupiter (बृहस्पति), Saturn (शनि), Rahu (राहु), and Ketu (केतु) — using four methods: Surya Siddhanta, Aryabhatiya, Siddhanta Shiromani, and Modern Ephemeris.

### 🧭 Nakshatra Tracker
Track the **27 lunar mansions** that divide the ecliptic into 13°20′ segments. Each Nakshatra includes its ruling deity, associated star(s), and cultural significance. Displays current Nakshatra based on the Moon's longitude, Tithi (lunar day) computation, and traditional Ghati/Pala time.

### 📊 Comparative Analysis
Overlay ancient and modern star charts to quantify accuracy across centuries. Visualise how closely Aryabhata's, Bhaskara's, and Surya Siddhanta's predictions align with contemporary data through accuracy metrics and visual overlays.

### 📚 Research Database
Browse a curated collection of manuscripts, mathematical derivations, and historical texts from the Surya Siddhanta, Aryabhatiya, and Siddhanta Shiromani.

### 🤖 AI Assistant
Ask questions about ancient Indian astronomy, calculation methods, or any feature in Koyomi. Powered by a **local Ollama/Llama 3** model — all inference runs on-device with no data sent to external servers.

---

## 🔭 The Nine Grahas

The nine celestial bodies tracked in Indian astronomy:

| Symbol | Name | Sanskrit | Role |
|:------:|------|----------|------|
| ☉ | Sun | सूर्य | Central luminary |
| ☽ | Moon | चन्द्र | Nakshatra ruler |
| ☿ | Mercury | बुध | Inner planet |
| ♀ | Venus | शुक्र | Inner planet |
| ♂ | Mars | मंगल | Outer planet |
| ♃ | Jupiter | बृहस्पति | Outer planet |
| ♄ | Saturn | शनि | Outer planet |
| ☊ | Rahu | राहु | Ascending lunar node (shadow planet) |
| ☋ | Ketu | केतु | Descending lunar node (shadow planet) |

---

## 📜 Ancient Astronomical Methods

### Surya Siddhanta (~400 CE)
One of the earliest known Sanskrit astronomical treatises. Provides foundational algorithms for celestial mechanics including mean and true planetary motions, eclipses, and cosmological models. Defines a sidereal year length of **365.2587565 days**.

### Aryabhatiya (499 CE)
Composed by **Aryabhata**, this text introduced a heliocentric-leaning model and remarkably precise calculations. Features sine-difference tables for trigonometric calculations and a sidereal rotation period of **23h 56m 4.1s**. Eclipse timing achieves accuracy within ~15 minutes.

### Siddhanta Shiromani (1150 CE)
Written by **Bhaskara II**, this work refined earlier methods with better correction factors. Applied early differential calculus concepts to astronomy. Eclipse predictions are accurate to within ~9 minutes. Improved lunar node calculations and planetary eccentricity parameters.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 14** | App Router, Server & Client Components |
| **TypeScript** | End-to-end type safety |
| **TailwindCSS** | Utility-first styling with custom Deep Space theme |
| **shadcn/ui** | Radix-based accessible component primitives |
| **Framer Motion** | Physics-based animations and transitions |
| **Zustand** | Lightweight global state management |
| **Lucide React** | Consistent icon set |
| **Ollama + Llama 3** | Local LLM for the AI Assistant |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** or **yarn**
- **Ollama** (optional — only needed for the AI Assistant)

### Installation

```bash
# Clone the repository
git clone https://github.com/yuv1kun/Koyomi.git
cd Koyomi

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### AI Assistant Setup (Optional)

To enable the AI Assistant feature:

1. Install Ollama from [ollama.ai](https://ollama.ai)
2. Pull a model:
   ```bash
   ollama pull llama3.2:3b  # Recommended for speed
   # or
   ollama pull llama3       # More accurate, slower
   ```
3. Start Ollama:
   ```bash
   ollama serve
   ```
4. The AI Assistant will automatically connect when the app detects Ollama running.

### Environment Variables

Create a `.env.local` file in the project root:

```env
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2:3b
```

> **Note:** These are only required for the AI Assistant. The rest of the platform works without any environment variables.

---

## 🎨 Deep Space Color Palette

The application uses a custom **Deep Space Theme** optimized for astronomical observation:

| Color | Hex | Preview | Usage |
|-------|-----|---------|-------|
| Void Black | `#000000` | ![#000000](https://via.placeholder.com/12/000000/000000?text=+) | Background |
| Cosmic Purple | `#6A0DAD` | ![#6A0DAD](https://via.placeholder.com/12/6A0DAD/6A0DAD?text=+) | Primary accent |
| Stellar Blue | `#4169E1` | ![#4169E1](https://via.placeholder.com/12/4169E1/4169E1?text=+) | Secondary accent |
| Supernova Gold | `#FFD700` | ![#FFD700](https://via.placeholder.com/12/FFD700/FFD700?text=+) | Highlights & Sanskrit text |
| Ghost White | `#F8F8FF` | ![#F8F8FF](https://via.placeholder.com/12/F8F8FF/F8F8FF?text=+) | Body text |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/                          # API routes
│   │   ├── chat/                     #   AI chat (Ollama)
│   │   ├── calculate/                #   Eclipse & planetary endpoints
│   │   ├── convert/                  #   Calendar conversion
│   │   └── stars/                    #   Star catalog queries
│   ├── star-charts/                  # Star chart generator page
│   ├── eclipse-predictor/            # Eclipse prediction page
│   ├── planetary-calculator/         # Planetary positions page
│   ├── nakshatra-tracker/            # Nakshatra tracking page
│   ├── comparative-analysis/         # Method comparison page
│   ├── ai-assistant/                 # AI chat interface page
│   ├── research/                     # Research database page
│   ├── docs/                         # Documentation page
│   ├── help/                         # Help & tutorials
│   └── ...                           # Bookmarks, history, saved charts, etc.
├── components/
│   ├── ui/                           # shadcn/ui primitives (Button, Card, Tabs, etc.)
│   ├── layout/                       # Navigation & Sidebar
│   ├── chat/                         # AI Chat Assistant floating widget
│   └── star-chart/                   # Star chart canvas renderer
└── lib/
    ├── utils.ts                      # Helpers, Nakshatra data, Tithi names, coordinate formatters
    ├── star-data.ts                  # Star catalog (RA, Dec, magnitude, constellation)
    ├── eclipse-calculations.ts       # Eclipse prediction algorithms (Aryabhata, Bhaskara)
    └── planetary-calculations.ts     # Planetary position algorithms (Surya Siddhanta params)
```

---

## 🔌 API Reference

All endpoints accept JSON request bodies and return JSON responses.

| Endpoint | Methods | Description |
|----------|---------|-------------|
| `/api/chat` | `GET` · `POST` | AI chat via Ollama — GET checks connection status, POST sends a message |
| `/api/calculate/eclipse` | `GET` · `POST` | Compute eclipse predictions using ancient algorithms |
| `/api/calculate/planetary-position` | `GET` · `POST` | Calculate planetary positions for a given date |
| `/api/convert/calendar` | `GET` · `POST` | Convert between Gregorian, Julian Day, and Panchanga dates |
| `/api/stars` | `GET` · `POST` | Query the star catalog and Nakshatra data |

---

## 📦 Deployment

### Vercel (Recommended)

```bash
npm run build
vercel deploy
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Deployment Notes

1. **AI Assistant** — Requires Ollama running locally or on a remote server. For cloud deployments, the AI Assistant will show as "disconnected" unless `OLLAMA_URL` points to an accessible Ollama instance.
2. **Environment Variables** — Set `OLLAMA_URL` to your Ollama server URL if hosting remotely.
3. **Static Export** — All pages except API routes can be statically exported:
   ```bash
   next build && next export
   ```

---

## 📝 Key Astronomical Terms

| Term | Sanskrit | Definition |
|------|----------|------------|
| Nakshatra | नक्षत्र | One of 27 lunar mansions dividing the ecliptic into 13°20′ segments |
| Tithi | तिथि | Lunar day — 1/30th of a synodic month |
| Rashi | राशि | Zodiac sign — a 30° division of the ecliptic |
| Graha | ग्रह | Planet or celestial body |
| Sthityardha | स्थित्यर्ध | Half-duration of an eclipse |
| Grasa | ग्रास | Eclipse magnitude / obscuration |
| Ayanamsha | अयनांश | Precession correction angle between tropical and sidereal zodiacs |
| Viksepa | विक्षेप | Celestial latitude of a body |
| Ghati / Pala | घटी / पल | Traditional Indian time units — 1 day = 60 Ghati, 1 Ghati = 60 Pala |

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — honoring the mathematical brilliance of ancient Indian astronomers.

---

<div align="center">

*"The stars are the landmarks of the universe."*
— Ancient Indian Astronomical Wisdom

<br />

**Built with ❤️ for the preservation of India's astronomical heritage**

☉ ☽ ☿ ♀ ♂ ♃ ♄ ☊ ☋

</div>
