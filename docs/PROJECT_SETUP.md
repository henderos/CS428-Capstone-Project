# Project Setup Guide

This guide covers initial installation, configuration, and development workflow for the NIST CSF Gap Assessment Tool.

> **After setup**: See [TESTING_GUIDE.md](./TESTING_GUIDE.md) for testing instructions.

## Prerequisites
- Node.js v18 or higher
- npm or yarn
- PostgreSQL (for production deployment)
- Git

## Initial Setup

### 1. Clone the Repository
```bash
git clone https://github.com/henderos/CS428-Capstone-Project.git
cd CS428-Capstone-Project
```

### 2. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ../frontend
npm install
```

### 3. Configure Environment Variables

The backend requires a `.env` file. A pre-configured version has been created at `backend/.env`.

**Default configuration:**
- Backend runs on port **5001**
- Frontend runs on port **3000**
- Frontend proxies API calls to `http://localhost:5001`

**To modify settings**, edit `backend/.env`:
```env
PORT=5001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
SESSION_TIMEOUT=1800000
```

If you change the backend port, also update `frontend/vite.config.js`:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:YOUR_PORT',
    changeOrigin: true
  }
}
```

### 4. Database Setup
To be configured based on deployment requirements. The project is structured to use PostgreSQL with Sequelize ORM.

Database configuration is in `backend/.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nist_csf_gap_assessment
DB_USER=postgres
DB_PASSWORD=your_password_here
```

### 5. Verify Installation

See [TESTING_GUIDE.md](./TESTING_GUIDE.md) for detailed testing instructions.

## Project Structure

```
CS428-Capstone-Project/
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components (Home, Functions, Overall)
│   │   ├── styles/        # CSS files
│   │   └── utils/         # Utility functions
│   ├── package.json
│   └── vite.config.js
│
├── backend/               # Express backend API
│   ├── src/
│   │   ├── routes/       # API route definitions
│   │   ├── models/       # Data models
│   │   ├── controllers/  # Business logic
│   │   ├── middleware/   # Authentication, validation
│   │   └── data/         # NIST CSF 2.0 data
│   ├── package.json
│   └── .env.example
│
└── docs/                 # Project documentation
```

## Development Workflow

### Running the Application

**Option 1: Two Separate Terminals**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

**Option 2: Using a Process Manager**
```bash
# Install concurrently (optional)
npm install -g concurrently

# Run both from project root (script to be added)
npm run dev
```

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
# Output will be in frontend/dist/
```

**Backend:**
No build step required. Ensure all environment variables in `.env` are configured for production.

## Team Responsibilities

### UI/UX (Ross Henderson)
- Design wireframes and style guide
- Work in `frontend/src/styles/` and component design

### Front End (Benjamin Breadon, Seojin Lee)
- Build React components in `frontend/src/components/`
- Develop pages in `frontend/src/pages/`
- Implement form validation and charts
- Handle PDF/CSV export

### Back End (Leo Wolf, Gabriel McVean)
- Develop API routes in `backend/src/routes/`
- Create data models in `backend/src/models/`
- Implement authentication (if needed)
- Set up database and seeding

### Data/Content (Reif Stanfield)
- Populate `backend/src/data/nist-csf-structure.json` with all 106 subcategories
- Ensure plain English descriptions for each subcategory
- Verify accuracy of NIST CSF 2.0 mapping

## Next Steps

1. **Data Team**: Complete the NIST CSF 2.0 data structure with all 106 subcategories
2. **Backend Team**:
   - Set up database schema
   - Implement subcategory and assessment APIs
   - Add data seeding script
3. **Frontend Team**:
   - Create reusable questionnaire components
   - Implement maturity level input forms
   - Build gap calculation logic
   - Design chart visualizations
4. **UI/UX Team**:
   - Finalize wireframes
   - Create comprehensive style guide
   - Design print layouts

## Common Configuration Issues

### Port Conflicts
If port 5001 or 3000 is already in use:
- **Backend**: Change `PORT` in `backend/.env`
- **Frontend**: Change `port` in `frontend/vite.config.js`
- Remember to update proxy settings if you change the backend port

### Environment Variables
The `.env` file is not tracked by git. Each team member needs to create their own based on `.env.example`.

### CORS Configuration
CORS is pre-configured for `http://localhost:3000`. If you change the frontend port, update `CORS_ORIGIN` in `backend/.env`.

For detailed troubleshooting and testing procedures, see [TESTING_GUIDE.md](./TESTING_GUIDE.md).

## Resources
- [NIST CSF 2.0 Official Documentation](https://www.nist.gov/cyberframework)
- [React Documentation](https://react.dev/)
- [Express Documentation](https://expressjs.com/)
- [Vite Documentation](https://vitejs.dev/)
