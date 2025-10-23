# Enterprise-wide Cybersecurity Gap Assessment Tool

## Project Overview
A user-friendly web application that guides organizations through the 106 subcategories of the NIST Cybersecurity Framework 2.0. The tool helps organizations assess their current cybersecurity maturity, define target maturity levels, and identify gaps across their enterprise.

## Purpose
This project simplifies the NIST CSF 2.0 into step-by-step guidance, allowing organizations to:
- Record current cybersecurity maturity levels (0-5 scale)
- Define desired maturity levels
- Automatically identify gaps and security risks
- Generate clear, actionable gap analysis reports

## Team
- **Sponsor**: Dave Nevin
- **Project Manager**: Benjamin Breadon
- **UI/UX**: Ross Henderson
- **Front End**: Benjamin Breadon, Seojin Lee
- **Back End**: Leo Wolf, Gabriel McVean
- **Data/Content**: Reif Stanfield

## Project Timeline
- **Start Date**: October 3, 2025
- **End Date**: December 5, 2025

## Key Features
- Web-based questionnaire covering all 106 NIST CSF 2.0 subcategories
- Maturity level assessment (0-5 scale for current and target states)
- Automatic gap calculation at subcategory, category, and function levels
- Clear visualization through tables and charts
- Export capabilities (PDF/CSV)
- Session timeout for security

## Project Structure
```
CS428-Capstone-Project/
├── frontend/           # Frontend application
│   └── src/
│       ├── components/ # Reusable UI components
│       ├── pages/      # Page components (Home, Functions, Overall)
│       ├── styles/     # CSS/styling files
│       └── utils/      # Utility functions
├── backend/            # Backend API
│   └── src/
│       ├── routes/     # API route definitions
│       ├── models/     # Data models
│       ├── controllers/# Business logic
│       ├── middleware/ # Authentication, validation, etc.
│       └── data/       # NIST CSF 2.0 data
└── docs/               # Project documentation
```

## Technology Stack
- **Frontend**: React.js
- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Deployment**: TBD

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL

### Installation
```bash
# Clone the repository
git clone https://github.com/henderos/CS428-Capstone-Project.git
cd CS428-Capstone-Project

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### Running the Application
```bash
# Start the backend (from backend directory)
npm run dev

# Start the frontend (from frontend directory)
npm start
```

## NIST CSF 2.0 Coverage
The tool covers all 6 major functions:
1. **Govern** - Organizational cybersecurity risk management strategy
2. **Identify** - Asset and risk understanding
3. **Protect** - Safeguards implementation
4. **Detect** - Anomaly and event identification
5. **Respond** - Incident response actions
6. **Recover** - Resilience and restoration

## Deliverables
- Fully functional web application
- User manual
- Final project report
- Class presentation

## License
TBD

## Contact
For questions or support, contact the project team.
