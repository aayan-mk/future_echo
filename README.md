# Future Echo – The Life Simulator 2035

## AI-Powered Life Simulation & Career Planning Platform

Future Echo helps users explore possible future life outcomes based on the decisions they make today. The system simulates future career paths, lifestyle outcomes, financial status, and skill growth from 2025 to 2035.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local or Atlas)
- **npm** v9+

### 1. Backend Setup
```bash
cd backend
npm install

# Configure environment
cp .env .env.local  # Edit with your settings

# Start the server
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Open the App
Navigate to **http://localhost:5173**

---

## 🏗️ Architecture

```
Echo_Into_Future/
├── backend/
│   ├── controllers/     # Route handlers
│   ├── models/          # MongoDB schemas (User, FuturePath, Simulation)
│   ├── routes/          # Express routes
│   ├── services/        # Business logic
│   │   ├── futurePrediction.js   # Career path prediction engine
│   │   ├── decisionImpact.js     # Decision impact calculator
│   │   └── chatAgent.js          # Future Self AI chat
│   ├── middleware/       # JWT auth middleware
│   └── server.js         # Express entry point
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route pages
│   │   ├── services/     # API client
│   │   ├── context/      # React contexts
│   │   ├── App.jsx       # Router & layout
│   │   └── index.css     # Design system
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **User Auth** | JWT-based register/login with bcrypt hashing |
| **Onboarding** | 5-step questionnaire capturing skills, interests, personality |
| **Career Prediction** | Weighted scoring engine generating 3-5 career paths |
| **Life Timeline** | Interactive 2025→2035 timeline with milestones |
| **Decision Simulator** | 8 life decisions that dynamically alter predictions |
| **Skills Gap Analysis** | Radar chart comparing current vs required skills |
| **Reality Check** | Shows consequences of inaction |
| **Future Self AI** | Chat with your AI-powered future self |
| **Financial Projections** | Income & growth rate charts across paths |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/user/profile` | Get user profile |
| POST | `/api/user/update` | Update profile |
| POST | `/api/future/generate` | Generate career paths |
| GET | `/api/future/timeline` | Get timeline for a path |
| GET | `/api/future/skills-gap` | Get skills gap analysis |
| POST | `/api/simulation/run` | Run decision simulation |
| GET | `/api/simulation/results` | Get simulation history |
| GET | `/api/simulation/decisions` | Get available decisions |
| POST | `/api/chat/future-self` | Chat with future self AI |

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 6, TailwindCSS, Framer Motion, Chart.js
- **Backend**: Node.js, Express 4, Mongoose 8
- **Database**: MongoDB
- **Auth**: JWT + bcrypt
- **AI**: OpenAI API (optional, smart fallback included)

---

## ⚙️ Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | Backend port |
| `MONGODB_URI` | `mongodb://localhost:27017/future-echo` | MongoDB connection |
| `JWT_SECRET` | (set in .env) | JWT signing secret |
| `OPENAI_API_KEY` | (optional) | OpenAI API key for chat |

---

## 🎨 Design System

- **Theme**: Futuristic dark with electric cyan accents
- **Fonts**: Orbitron (display), Inter (body), JetBrains Mono (code)
- **Components**: Glassmorphism cards, glowing borders, smooth animations
- **Palette**: `#0a0a0f` (black), `#0f172a` (navy), `#00f0ff` (cyan), `#7c3aed` (accent)

---

## 📦 Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel |
| Backend | Render / AWS |
| Database | MongoDB Atlas |

---

## License

MIT
