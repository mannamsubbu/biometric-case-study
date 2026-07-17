# Secure Biometric E-Voting System

Phase 1 setup for the Biometric E-Voting System.

## Requirements
- Node.js (for frontend)
- Python 3.11 (for backend)
- PostgreSQL (database)

## Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Backend Setup
1. `cd backend`
2. `python -m venv venv`
3. Activate venv (`venv\Scripts\activate` on Windows, `source venv/bin/activate` on macOS/Linux)
4. `pip install -r requirements.txt`
5. `uvicorn main:app --reload`
