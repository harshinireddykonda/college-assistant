# 🎓 College Assistant - Final Year Project

A complete student dashboard web app with AI-style features, built using **HTML, CSS, and JavaScript** (no backend required — uses browser LocalStorage as a database).

## ✨ Features
- 🌗 Dark / Light Theme toggle
- 🔐 Login & Registration (LocalStorage based)
- 📊 Dashboard with CGPA, Attendance, Placement Score
- 📈 CGPA Predictor (formula-based prediction + category)
- 📉 Attendance Tracker (subject-wise, alerts, trend chart)
- 📚 AI Subject Recommender (based on interests/skills)
- 💼 Placement Readiness Analyzer (score + suggestions)
- 🤖 AI Chatbot (rule-based responses to common queries)
- 📝 Smart Study Planner (tasks, weekly goals, exam countdown, calendar)
- 📊 Analytics Dashboard (Chart.js graphs: CGPA, attendance, radar, pie)
- 📄 Resume Analyzer (keyword & structure based scoring)
- 🧩 Skill Gap Analysis (current vs target skill levels)
- 🏅 Certificate Tracker
- 🏆 Leaderboard (ranks all registered users by placement score)

## 📁 Project Structure
```
college-assistant/
├── index.html          # Login / Registration page
├── style.css           # Global styles (theme variables, layout)
├── script.js           # Shared logic (auth, predictions, chatbot, db helpers)
├── assets/
│   └── logo.png
└── pages/
    ├── dashboard.html
    ├── predictor.html
    ├── attendance.html
    ├── recommender.html
    ├── placement.html
    ├── chatbot.html
    ├── planner.html
    ├── analytics.html
    ├── resume.html
    ├── skillgap.html
    ├── certificates.html
    └── leaderboard.html
```

## 🚀 How to Run (VS Code)

### Option 1: Live Server (Recommended)
1. Extract the ZIP and open the `college-assistant` folder in **VS Code**.
2. Install the **"Live Server"** extension (by Ritwick Dey) from the Extensions tab.
3. Right-click on `index.html` → **"Open with Live Server"**.
4. Your browser will open at `http://127.0.0.1:5500/index.html`.

### Option 2: Direct Open
1. Simply double-click `index.html` to open it in your browser.
2. Everything works offline (Chart.js loads via CDN, so internet is needed for charts).

## 👤 Usage
1. Go to the **Register** tab and create an account (name, email, roll number, branch, password).
2. After registering, you're auto-logged in and redirected to the Dashboard.
3. Explore all features from the left sidebar.
4. All your data (CGPA, attendance, tasks, certificates, etc.) is saved in your browser's LocalStorage — it persists across sessions on the same browser.
5. Register multiple accounts to see the **Leaderboard** populate with rankings.

## ⚠️ Notes
- This is a **frontend-only demo project** — there is no real backend/server or actual AI model. The "AI" features (chatbot, recommender, predictor) use rule-based logic and formulas to simulate AI behavior, perfect for a final-year project demo.
- Data is stored per-browser using `localStorage`. Clearing browser data will reset everything.
- Charts require an internet connection (Chart.js is loaded from CDN).

## 🛠️ Tech Stack
- HTML5, CSS3 (custom properties for theming)
- Vanilla JavaScript (ES6+)
- Chart.js (via CDN) for graphs
- LocalStorage API for data persistence

---
Good luck with your project presentation! 🎉
