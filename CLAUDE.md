# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MyTrackAI is a nutrition tracking app with AI-powered meal analysis from photos. The app helps users track if their meals align with their health goals.

**Technology Stack:**
- Frontend: React Native with Expo Go
- Backend: Python with FastAPI
- Database: PostgreSQL
- AI/ML: OpenAI ChatGPT API with vision capabilities for food recognition and nutritional analysis

## Development Commands

### Frontend (React Native/Expo)
```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on specific platform
npx expo start --ios
npx expo start --android

# Build for production
npx expo build:ios
npx expo build:android
```

### Backend (FastAPI)
```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start development server
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Run database migrations
alembic upgrade head

# Create new migration
alembic revision --autogenerate -m "description"
```

### Database (PostgreSQL)
```bash
# Create database and user
createdb nutrition_app
createuser nutrition_user
```

## Architecture Overview

### Frontend Structure
- **Screens**: Main app screens (Login, Registration, Camera, Calendar, Profile)
- **Components**: Reusable UI components
- **Navigation**: React Navigation setup for app routing
- **API**: HTTP client setup for backend communication
- **Hooks**: Custom React hooks for state management

### Backend Structure
- **Models**: SQLAlchemy models for User, Meal, CustomMeal, etc.
- **API Routes**: FastAPI endpoints for authentication, meal analysis, diet management
- **Services**: Business logic for meal analysis using ChatGPT API, diet generation
- **Database**: PostgreSQL with Alembic migrations

### Key Features
1. **User Onboarding**: Chatbot interface using react-native-gifted-chat
2. **AI Meal Analysis**: Camera integration with expo-camera + ChatGPT vision API for food recognition
3. **Diet Calendar**: Calendar view with react-native-calendars showing planned meals
4. **Custom Meals**: User-created meal logging with ingredient search

### Authentication
- JWT-based authentication
- User profiles include: height, weight, age, gender, fitness goals, activity level

### Database Models
- **User**: Profile information and authentication
- **Meal**: Planned meals in diet calendar
- **CustomMeal**: User-created meals with ingredients
- **MealLog**: Tracking of consumed meals

### AI Integration
- OpenAI ChatGPT API with vision capabilities for analyzing food images
- Backend service processes images and sends to ChatGPT for food identification and nutritional estimation
- Responses parsed to extract calories, protein, carbs, fat, and portion information

## UI/UX Guidelines
- Clean, modern, professional interface
- Seamless and intuitive user experience
- Consistent styling using StyleSheet.create() or NativeWind
- Component library: React Native Paper or React Native Elements

## Enhancement Ideas
- Barcode scanning for packaged foods
- Hydration tracking
- Community/social features for sharing progress
- Integration with Apple Health or Google Fit
