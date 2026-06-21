# TheySaid E2E Test Suite
Cypress automation for [evo.dev.theysaid.io](https://evo.dev.theysaid.io)

**Author:** Muhamed Hammad | [LinkedIn](https://linkedin.com/in/muhamed-hammad) | [GitHub](https://github.com/M-Hammad92)

---

## 🧪 Test Coverage

| Flow | File | Description |
|------|------|-------------|
| Flow 1 | `01_login.cy.js` | Login with valid/invalid credentials |
| Flow 2 | `02_create_project.cy.js` | Create a new AI project |
| Flow 3 | `03_teach_ai.cy.js` | Upload document/URL via Teach AI |
| Flow 4 | `04_publish_survey.cy.js` | Publish project + take survey |

> ⚠️ Registration is excluded — requires manual OTP entry per task instructions.

---

## 🚀 Setup & Run

### Prerequisites
- Node.js >= 16
- npm

### Install
```bash
npm install
```

### Run all tests (headless)
```bash
npm run cy:run
```

### Open Cypress UI
```bash
npm run cy:open
```

### Run specific flow
```bash
npx cypress run --spec "cypress/e2e/01_login.cy.js"
```

---

## 🏗 Project Structure

```
cypress-theysaid/
├── cypress/
│   ├── e2e/
│   │   ├── 01_login.cy.js          # Flow 1: Login
│   │   ├── 02_create_project.cy.js # Flow 2: Create Project
│   │   ├── 03_teach_ai.cy.js       # Flow 3: Teach AI Upload
│   │   └── 04_publish_survey.cy.js # Flow 4: Publish + Survey
│   ├── support/
│   │   ├── commands.js             # Custom reusable commands
│   │   └── e2e.js                  # Global config
│   └── fixtures/
│       └── testData.js             # Test data
├── cypress.config.js
├── package.json
└── README.md
```

---

## 🤖 AI Tools Used
- **Claude (Anthropic)** — test architecture, selector strategy, code generation
- Tests designed with AI-assisted exploratory analysis of the app

---

## 🐛 Bonus Bug Found

**Bug:** [See issue report in repo or session recording]

---

## 📹 Session Recording
[Google Drive Recording Link — added after submission]
