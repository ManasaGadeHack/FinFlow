# FinFlow
FinFlow — Smart Expense &amp; Budget Planner
# 💰 FinFlow — Smart Budget Planner

> Built for the **AWS Cloud Innovation Hackathon — Prompt Builder 2026**
> Track expenses, set budgets, and get AI-powered financial recommendations.

---

## 🌐 Live Demo
[Click here to view the live site](https://your-deployment-link.netlify.app)

---

## 📸 Pages
| Page | Description |
|------|-------------|
| 🏠 Dashboard | Summary cards, spending chart, smart recommendations |
| 📋 Transactions | Add, filter, search and delete transactions |
| 🎯 Budget | Set monthly category budgets with progress bars |
| 📊 Analytics | Bar charts, pie charts, top spending breakdown |
| ⚙️ Settings | Profile, export JSON/PDF, import and data management |

---

## ✨ Features
- Add income and expense transactions
- Filter by category, type and search by note
- Set monthly budgets per category with visual progress bars
- Smart AI-style recommendations based on your spending
- Export full transaction report as PDF
- Export and import data as JSON backup
- Fully responsive — works on mobile and desktop
- No login required — data stored in browser localStorage

---

## 🛠️ Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Charts | Chart.js |
| Fonts | Syne + DM Mono (Google Fonts) |
| Storage | localStorage (client-side) |
| Deployment | Netlify / AWS Amplify |

---

## ☁️ Cloud Architecture (AWS)
For production scale this project would use:
- **AWS Amplify** — Frontend hosting and CI/CD
- **AWS Cognito** — User authentication and authorization
- **AWS DynamoDB** — NoSQL database for transaction storage
- **AWS Lambda** — Serverless API for budget recommendations
- **AWS S3** — PDF report storage and backup
- **AWS CloudWatch** — Monitoring and analytics

---

## 🚀 Run Locally
No installation needed. Just clone and open:

git clone https://github.com/Alekhya2007/FinFlow.git
cd finflow
open index.html

Or simply drag the folder into netlify.com/drop for an instant live link.

---

## 📁 Project Structure

finflow/
├── index.html          # Dashboard
├── transactions.html   # All transactions
├── budget.html         # Budget planner
├── analytics.html      # Charts & analytics
├── settings.html       # Settings & data export
├── style.css           # Global styles
├── app.js              # Shared utilities
└── settings.js         # Settings page logic

---

## 📄 License
MIT License — free to use and modify.

---
