# MyTrackAI - AI-Powered Nutrition Tracking App

MyTrackAI is a modern nutrition tracking application with AI-powered meal analysis. Users can take photos of their meals and get instant nutritional information to track their health goals.

## 🚀 Features

- **User Authentication** - JWT-based secure login and registration
- **Profile Management** - Comprehensive user profiles with fitness goals
- **Modern UI** - Clean, intuitive React Native interface
- **Database Management** - PostgreSQL with Alembic migrations
- **Docker Support** - Easy development setup with Docker Compose

## 🛠 Technology Stack

### Frontend
- **React Native** with Expo Go
- **React Navigation** for routing
- **AsyncStorage** for local data persistence
- **Axios** for API communication

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy 2.0** - Database ORM
- **Alembic** - Database migrations
- **PostgreSQL** - Database
- **JWT Authentication** - Secure token-based auth
- **Pydantic** - Data validation

### DevOps
- **Docker Compose** - PostgreSQL and pgAdmin containers
- **Git** - Version control

## 📱 Getting Started

### Prerequisites
- Node.js and npm
- Python 3.12+
- Docker and Docker Compose
- Git

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd nutrition-app
```

### 2. Setup Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Setup Database
```bash
# Start PostgreSQL with Docker
docker-compose up -d

# Run migrations
cd backend
source venv/bin/activate
alembic upgrade head
```

### 4. Setup Frontend
```bash
cd frontend
npm install
```

### 5. Start Development Servers

**Backend:**
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload --host 0.0.0.0 --port 8001
```

**Frontend:**
```bash
cd frontend
npx expo start
```

## 🔧 Configuration

### Backend Environment
Copy `backend/.env.example` to `backend/.env` and update:
```env
DATABASE_URL=postgresql://nutrition_user:password@localhost/nutrition_app
SECRET_KEY=your-secret-key-here
OPENAI_API_KEY=your-openai-api-key-here
```

### Frontend API Configuration
Update `frontend/services/api.js` with your computer's IP address for mobile testing:
```javascript
const API_BASE_URL = 'http://YOUR_IP_ADDRESS:8001';
```

## 📊 Database Management

### Access pgAdmin
- URL: http://localhost:8080
- Email: admin@nutrition.app
- Password: admin123

### Create New Migration
```bash
cd backend
source venv/bin/activate
alembic revision --autogenerate -m "Description"
alembic upgrade head
```

## 🧪 Testing

### Test Authentication API
```bash
cd backend
python test_auth.py
```

### Mobile Testing
1. Install Expo Go app on your phone
2. Make sure your phone and computer are on the same network
3. Scan QR code from `npx expo start`

## 📁 Project Structure

```
nutrition-app/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── core/           # Core functionality (auth, config, db)
│   │   ├── models/         # SQLAlchemy models
│   │   ├── routers/        # API endpoints
│   │   ├── schemas/        # Pydantic schemas
│   │   └── services/       # Business logic
│   ├── alembic/            # Database migrations
│   └── requirements.txt    # Python dependencies
├── frontend/               # React Native app
│   ├── app/               # Expo Router screens
│   ├── components/        # Reusable components
│   ├── contexts/          # React contexts
│   ├── services/          # API client
│   └── package.json       # Node dependencies
├── docker-compose.yml     # Database containers
└── README.md
```

## 🔐 Authentication Flow

1. **Registration** - Create account with username/email/password
2. **Login** - Authenticate and receive JWT token
3. **Profile** - Update personal information and fitness goals
4. **Auto-login** - Persistent sessions with AsyncStorage

## 🎯 Current Features

- ✅ User registration and authentication
- ✅ Profile management with fitness goals
- ✅ Secure JWT token handling
- ✅ Modern React Native UI
- ✅ PostgreSQL database with migrations
- ✅ Docker development environment

## 🚧 Planned Features

- 📸 AI-powered meal photo analysis
- 📅 Meal planning calendar
- 📊 Nutrition tracking and analytics
- 🍽️ Custom meal creation
- 📱 Barcode scanning
- 💧 Hydration tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure Docker containers are running: `docker-compose ps`
   - Check database URL in `.env` file

2. **Frontend Can't Connect to Backend**
   - Update API_BASE_URL in `frontend/services/api.js`
   - Ensure backend is running on port 8001

3. **Migration Errors**
   - Reset database: `docker-compose down -v && docker-compose up -d`
   - Rerun migrations: `alembic upgrade head`

4. **Expo Connection Issues**
   - Use same WiFi network for phone and computer
   - Try tunnel mode: `npx expo start --tunnel`

## 📞 Support

For issues and questions, please open a GitHub issue or contact the development team.