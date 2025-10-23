# Testing Guide

This guide covers how to test the NIST CSF Gap Assessment Tool application.

> **Prerequisites**: Complete installation and configuration steps in [PROJECT_SETUP.md](./PROJECT_SETUP.md) before testing.

## Overview

This testing guide covers:
- Running and verifying the application locally
- Testing API endpoints
- Functional testing of UI navigation
- Expected vs. not-yet-implemented features

## Quick Start Testing

### 1. Start the Backend Server

Open a terminal window and run:

```bash
cd backend
npm run dev
```

You should see:
```
Server is running on port 5001
```

**Test the backend is working:**
Open your browser and navigate to:
- http://localhost:5001/api/health

You should see:
```json
{
  "status": "OK",
  "message": "NIST CSF Gap Assessment API is running"
}
```

### 2. Start the Frontend Development Server

Open a **second** terminal window (keep the backend running):

```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:3000/
```

### 3. Verify Frontend Loads

Open your browser to **http://localhost:3000**

**Expected elements on home page:**
- Welcome message
- Maturity scale (0-5) explanation
- Six colorful function cards (Govern, Identify, Protect, Detect, Respond, Recover)
- "View Overall Assessment" button

### 4. Test Navigation

Click on each function card to verify the routing works:
- Click "Govern" → should navigate to /govern
- Click "Identify" → should navigate to /identify
- Click "Protect" → should navigate to /protect
- Click "Detect" → should navigate to /detect
- Click "Respond" → should navigate to /respond
- Click "Recover" → should navigate to /recover

Click "View Overall Assessment" to see the Overall page.

Use "Back to Home" button to return to the home page.

## API Endpoint Testing

### Using Browser
Navigate to these URLs in your browser:

1. **Health Check:**
   - http://localhost:5001/api/health

2. **Get All Subcategories:**
   - http://localhost:5001/api/subcategories

3. **Get Subcategories by Function:**
   - http://localhost:5001/api/subcategories/function/Govern
   - http://localhost:5001/api/subcategories/function/Identify

### Using curl (Command Line)

**Health Check:**
```bash
curl http://localhost:5001/api/health
```

**Get All Subcategories:**
```bash
curl http://localhost:5001/api/subcategories
```

**Get Subcategories by Function:**
```bash
curl http://localhost:5001/api/subcategories/function/Govern
```

**Calculate Gap Analysis (POST request):**
```bash
curl -X POST http://localhost:5001/api/assessments/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "assessments": [
      {
        "subcategoryId": "GV.OC-01",
        "currentLevel": 2,
        "targetLevel": 4
      },
      {
        "subcategoryId": "GV.OC-02",
        "currentLevel": 1,
        "targetLevel": 5
      }
    ]
  }'
```

### Using Postman or Insomnia

1. **GET Request** to `http://localhost:5001/api/health`
2. **GET Request** to `http://localhost:5001/api/subcategories`
3. **POST Request** to `http://localhost:5001/api/assessments/calculate`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
   ```json
   {
     "assessments": [
       {
         "subcategoryId": "GV.OC-01",
         "currentLevel": 2,
         "targetLevel": 4
       }
     ]
   }
   ```

## Troubleshooting Test Issues

### Backend API Not Responding

**Health check fails or returns errors:**
1. Verify the backend server is running (check terminal output)
2. Confirm you're using the correct port (5001, not 5000)
3. Check for error messages in the backend terminal
4. Try restarting: Press Ctrl+C and run `npm run dev` again

### Frontend Not Loading

**Blank page or errors in browser:**
1. Open browser console (F12 → Console tab) and check for errors
2. Verify the backend is running on port 5001
3. Check Network tab (F12 → Network) to see if API calls are failing
4. Confirm you're accessing `http://localhost:3000`

**Navigation not working:**
1. Check browser console for React Router errors
2. Clear browser cache and reload
3. Verify all page files exist in `frontend/src/pages/`

### API Test Failures

**Curl commands return errors:**
- Verify the backend is running
- Check you're using the correct port (5001)
- Ensure the endpoint path is correct (`/api/...`)

**CORS errors in browser:**
- This indicates backend/frontend communication issues
- See [PROJECT_SETUP.md](./PROJECT_SETUP.md) for CORS configuration

For installation and configuration issues, see [PROJECT_SETUP.md](./PROJECT_SETUP.md).

## Testing Checklist

- [ ] Backend server starts without errors
- [ ] Backend health check endpoint responds
- [ ] Frontend dev server starts without errors
- [ ] Home page loads in browser
- [ ] All 6 function cards are visible
- [ ] Clicking each function card navigates correctly
- [ ] "View Overall Assessment" button works
- [ ] "Back to Home" button works
- [ ] Browser console has no errors
- [ ] API endpoints respond (test with browser or curl)

## What's Not Working Yet

The following features are not yet implemented (expected):
- Database connection (no database setup yet)
- Actual subcategory data loading (shows placeholder text)
- Assessment questionnaires (need to be built)
- Gap calculation display (logic exists but no UI)
- Charts and visualizations (placeholders only)
- PDF/CSV export (not implemented)
- Session timeout (not implemented)
- Authentication (optional, not implemented)

These will be developed by the team in subsequent phases.

## Next Testing Steps

Once the team implements features:

1. **After Database Setup:**
   - Test database connection
   - Verify data seeding
   - Check subcategory queries

2. **After Questionnaire Components:**
   - Test maturity level inputs
   - Verify form validation
   - Check data persistence in state

3. **After Gap Calculation:**
   - Test calculation accuracy
   - Verify results display
   - Check aggregation by category/function

4. **After Chart Implementation:**
   - Test chart rendering
   - Verify data accuracy in charts
   - Check responsive behavior

5. **After Export Features:**
   - Test PDF generation
   - Test CSV export
   - Verify exported data accuracy

## Automated Testing (Future)

When ready to add automated tests:

**Backend:**
```bash
cd backend
npm test
```

**Frontend:**
```bash
cd frontend
npm test
```

(Test frameworks are included in package.json but no tests are written yet)
