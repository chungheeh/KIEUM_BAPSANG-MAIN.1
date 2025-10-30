# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

키움밥상 (Kieum Bapsang) is a child welfare nutrition management platform that helps track children's nutritional intake and health status. The system analyzes meal nutrition data, compares it against age-specific recommended intake standards, and provides personalized nutrition improvement guidance.

## Architecture

This is a full-stack web application with separate frontend and backend components:

### Backend (Python/FastAPI)
- **FastAPI application** (`backend/app.py`, `backend/main.py`) with REST API endpoints
- **OCR Engine** (`backend/clova_ocr.py`) - Integrates Naver Clova OCR for extracting nutrition information from images
- **ROI Processing** (`backend/roi_processor.py`) - Preprocesses images to optimize OCR accuracy for nutrition labels
- **Services Layer**:
  - `meals_service.py` - Manages meal records and nutrition data
  - `user_service.py` - Handles user profiles and authentication
- **Data Models** (`backend/models.py`, `backend/user_models.py`) - Pydantic models for validation
- **Database** (`backend/database.py`) - PostgreSQL connection using psycopg2 with context managers
- **API Routes** (`backend/api_routes.py`) - Centralized route definitions including:
  - OCR upload and processing (`/ocr/upload`)
  - Meal CRUD operations (`/meals/*`)
  - Nutrition comparison against age-group averages (`/nutrition/compare/*`)
  - User profile management (`/user/profile/*`)
  - Google OAuth authentication (`/auth/google`)

### Frontend (React/TypeScript)
- **React 19** with **TypeScript** and **Tailwind CSS**
- **State Management**:
  - Zustand stores (`frontend/src/lib/store.js`) - Auth and meals state
  - React Query (@tanstack/react-query) for server state
- **Routing**: React Router v7 with layout wrapper for navigation
- **Authentication**: Google OAuth using @react-oauth/google
- **Feature-based organization**:
  - `features/meals/` - Meal tracking components and hooks
  - `features/auth/` - Authentication components
  - `features/dashboard/` - Dashboard widgets
  - `features/mypage/` - User profile components
- **Pages**: Dashboard, Meals, NutritionAnalysis, Calendar, MyPage, Settings, Login
- **UI Components**: Reusable components in `components/ui/`

### Database Schema
- **nutrition_records** - Stores meal entries with nutrition data (JSONB field)
- **average_nutrition** - Contains age-group specific recommended nutrition values
- **user_profiles** - User information including Google authentication, age, height, weight, protector info

## Development Commands

### Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
# Create .env file with:
# - CLOVA_OCR_API_URL
# - CLOVA_OCR_SECRET_KEY
# - DB_HOST, DB_NAME, DB_USER, DB_PASSWORD, DB_PORT
# - HOST, PORT, DEBUG, ALLOWED_ORIGINS

# Run development server (with auto-reload)
python main.py

# Or use uvicorn directly
uvicorn app:app --reload --host 0.0.0.0 --port 8000

# Server runs at http://localhost:8000
# API docs available at http://localhost:8000/docs
```

### Frontend

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Configure environment variables
# Create .env file with:
# - REACT_APP_GOOGLE_CLIENT_ID

# Run development server
npm start
# Or
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

## Key Technical Details

### OCR Processing Flow
1. Image uploaded to `/ocr/upload` endpoint
2. Optional ROI (Region of Interest) detection to crop nutrition label area
3. Image sent to Naver Clova OCR API for text extraction
4. Text post-processed to extract structured nutrition values (calories, protein, carbs, fat, sodium, sugar, etc.)
5. Returns nutrition data in standardized format

### Nutrition Comparison System
- User's daily intake is aggregated from meal records
- Compared against `average_nutrition` table data for their age group
- Status determined as "부족" (deficient), "적정" (adequate), or "과다" (excessive) based on ±20% threshold
- Endpoint: `/nutrition/compare/{user_id}/{target_date}`

### Authentication Flow
1. Google OAuth login via frontend
2. Backend receives Google credential at `/auth/google`
3. Checks if user exists by `google_id`
4. Returns existing profile or prompts for additional info
5. New users complete profile at `/user/profile`

### State Management Pattern
- Backend: Service classes handle business logic, database module provides connection context managers
- Frontend: Zustand for client state (auth, local meal edits), React Query for server data fetching/caching
- API responses use consistent structure: `{ success: bool, message: string, data: any }`

## Important Notes

- **CORS**: Backend configured to allow frontend origins via `ALLOWED_ORIGINS` env var
- **Image Formats**: OCR supports base64-encoded images (JPEG/PNG) or file uploads
- **Date Handling**: Nutrition records and meal entries use ISO date format (YYYY-MM-DD)
- **Mock Data**: If Clova OCR API is not configured, backend returns mock nutrition data
- **Mobile-First**: Frontend designed for mobile with bottom navigation and safe-area insets
- **Korean Language**: All user-facing text and data labels are in Korean

## Communication and Git Workflow

### Language Requirements
- **모든 응답은 한국어로 작성해야 합니다**
- All responses to the user must be in Korean
- Code comments should be in Korean when added or modified
- Commit messages must be in Korean

### Git Commit Guidelines
- **코드를 수정할 때마다 커밋을 생성하세요**
- Create a commit after each meaningful code change
- Use descriptive commit messages in Korean that explain what was changed and why
- Follow this commit message format:
  ```
  [타입] 간단한 제목

  - 변경 사항 상세 설명
  - 추가 변경 사항

  🤖 Generated with Claude Code
  Co-Authored-By: Claude <noreply@anthropic.com>
  ```
- Commit types: `[추가]` (add), `[수정]` (modify), `[삭제]` (delete), `[버그수정]` (bugfix), `[리팩토링]` (refactor)

### Issue Tracking
- **의미 있는 변경 사항이나 버그 수정 시 이슈를 생성하세요**
- Create GitHub issues for significant changes or bug fixes
- Link commits to issues using keywords: `Closes #이슈번호`, `Fixes #이슈번호`, `Resolves #이슈번호`
- Issue titles and descriptions should be in Korean

## Task Master AI Instructions
**Import Task Master's development workflow commands and guidelines, treat as if import is in the main CLAUDE.md file.**
@./.taskmaster/CLAUDE.md
