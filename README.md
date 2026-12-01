# 🔎 FindIt — Smart Campus Lost & Found

<p align="center">
  <strong>Lost Something? Find It. Found Something? Return It.</strong>
</p>

<p align="center">
  A smart campus Lost & Found web application designed to help students and campus communities report lost items, discover found belongings, and reconnect items with their rightful owners.
</p>

<p align="center">
  <a href="https://findit-theta-ebon.vercel.app/"><strong>🌐 Live Demo</strong></a> •
  <a href="https://github.com/salih-x-tech/FindIt"><strong>📂 GitHub Repository</strong></a>
</p>

---

## 📸 Screenshots

### Home Page

![FindIt Homepage](docs/screenshots/homepage.png)

### Explore Items

Browse lost and found listings, search for items, and filter results.

![Explore Page](docs/screenshots/explore.png)

### Smart Matching

Find potential matches between lost and found reports using a scoring-based matching system.

![Matches Page](docs/screenshots/matches.png)

---

## 📌 About the Project

**FindIt** is a Smart Campus Lost & Found platform developed for **JUGAAR JUNCTION 2026 at CUSIT Peshawar**.

Losing personal belongings on campus can be frustrating. Traditional lost-and-found systems often rely on notice boards, informal messages, or manual searching.

FindIt provides a centralized platform where users can:

- Report lost belongings.
- Report found items.
- Explore available listings.
- Discover potential matches.
- Submit claims to recover items.
- Manage the return process.

The platform aims to make the campus lost-and-found process more organized, accessible, and efficient.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📝 Lost & Found Reporting | Submit reports for lost or found belongings. |
| 🔍 Search Items | Search listings using keywords. |
| 🗂️ Category Filtering | Filter listings by item category. |
| ⚙️ Status Filtering | View active or returned items. |
| 🤝 Smart Matching Engine | Identify potential lost-and-found matches using similarity scoring. |
| 📊 Match Score | Evaluate similarities between reports. |
| 💡 Match Explanation | See why two items are considered a potential match. |
| 📩 Claim System | Submit claims for found items. |
| 🛡️ Private Ownership Clue | Keep private identifying clues out of public listings. |
| ✅ Claim Review | Accept or reject submitted claims. |
| 📦 Return Workflow | Mark successfully recovered items as returned. |
| 📱 Responsive UI | Designed for desktop and mobile screen sizes. |
| 💾 Local Persistence | Store reports and claims in browser LocalStorage. |

---

## 🧠 Smart Matching Engine

FindIt includes a rule-based matching engine that compares lost-item reports with found-item reports to identify potential matches.

The matching system evaluates several attributes and assigns a score.

### Scoring Logic

| Matching Attribute | Points |
|---|---:|
| Same Category | 30 |
| Same Color | 25 |
| Same Location | 25 |
| Description Keyword Similarity | Up to 20 |
| **Maximum Score** | **100** |

### How It Works

1. The system retrieves active lost and found reports.
2. It compares relevant item attributes.
3. It calculates a similarity score.
4. It ranks potential matches by score.
5. It displays match explanations to help users understand the result.

> Match scores are suggestions to assist users. They are not proof of ownership.

---

## 🔄 Application Workflow

```mermaid
flowchart TD
    A[User Opens FindIt] --> B[Report Lost or Found Item]
    B --> C[Item Stored in Browser]
    C --> D[Explore Listings]
    D --> E[Matching Engine]
    E --> F[Potential Match Found]
    F --> G[Submit Claim]
    G --> H[Claim Review]
    H --> I{Claim Decision}
    I -->|Accepted| J[Item Returned]
    I -->|Rejected| K[Claim Rejected]
    J --> L[Mark as Returned]
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI development |
| JavaScript | Application logic |
| Vite | Development server and build tool |
| Tailwind CSS v4 | Styling and responsive design |
| Lucide React | Icons |
| LocalStorage | Client-side data persistence |
| Vercel | Deployment and hosting |

---

## 🏗️ Project Structure

```text
FindIt/
├── docs/
│   ├── screenshots/
│   │   ├── homepage.png
│   │   ├── explore.png
│   │   └── matches.png
│   ├── SRS.md
│   └── DEVELOPMENT_LOG.md
├── src/
│   ├── components/
│   │   └── ReportForm.jsx
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   └── ...
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run FindIt locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v24 recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/salih-x-tech/FindIt.git
```

### 2. Navigate to the Project Directory

```bash
cd FindIt
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## 🧪 Quality Checks

Run the following commands before contributing or deploying changes.

### ESLint

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 💾 Data Storage

FindIt currently uses the browser's **LocalStorage** for saving items and claims.

Storage keys:

- `findit_items`
- `findit_claims`

This means:

- Data is stored locally in the browser.
- Data persists across page reloads on the same browser.
- Data is not synchronized between different devices or browsers.
- Clearing browser storage may remove saved reports and claims.
- The current version does not include a backend database or user authentication.

---

## 🌐 Deployment

FindIt is deployed using **Vercel**.

<p align="center">
  <a href="https://findit-theta-ebon.vercel.app/">
    <strong>🚀 Visit FindIt Live</strong>
  </a>
</p>

Deployment is connected to the GitHub repository, allowing updates to be deployed through the connected workflow.

---

## 📚 Documentation

Project documentation is available inside the `docs/` directory.

- [Software Requirements Specification (SRS)](docs/SRS.md)
- [Development Log](docs/DEVELOPMENT_LOG.md)

---

## 🎯 Project Goals

- Improve the campus lost-and-found experience.
- Reduce the difficulty of finding lost belongings.
- Encourage students to return found items.
- Introduce an organized digital reporting process.
- Demonstrate practical application of frontend development and matching logic.

---

## 🔮 Future Improvements

- Backend API integration.
- Database-based persistent storage.
- User authentication and profiles.
- Real-time notifications.
- Image uploads for item reports.
- Advanced matching algorithms.
- AI-assisted item matching.
- Admin dashboard.
- Cross-device synchronization.

---

## 👨‍💻 Developer

**Salih Hayat**

BS Computer Science Student | Full-Stack Web Developer

<p>
  <a href="https://github.com/salih-x-tech">GitHub</a> •
  <a href="https://linkedin.com/in/salih-hayat-b30097332">LinkedIn</a> •
  <a href="https://salih-portfolio-seven.vercel.app/">Portfolio</a> •
  <a href="mailto:salihhayat2241@gmail.com">Email</a>
</p>

---

<p align="center">
  Built for <strong>JUGAAR JUNCTION 2026</strong> — CUSIT Peshawar
</p>

<p align="center">
  <strong>Lost Something? Find It. Found Something? Return It. 🔎</strong>
</p>