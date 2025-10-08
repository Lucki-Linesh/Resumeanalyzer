# GUIDORA Local Development Setup Guide

## ✅ What's Working
- Frontend React App: http://localhost:3001
- Environment Configuration: `.env` file configured

## 🔧 Required Local Setup

### 1. Install Python 3.11+
```powershell
# Download from: https://www.python.org/downloads/
# Or using winget:
winget install Python.Python.3.11
```

### 2. Install MongoDB Locally
```powershell
# Option A: Using winget (recommended)
winget install MongoDB.MongoDB

# Option B: Manual installation
# Download from: https://www.mongodb.com/try/download/community
# Install and start MongoDB service
```

### 3. Install Redis Locally
```powershell
# Option A: Using winget
winget install Redis.Redis

# Option B: Manual installation
# Download from: https://redis.io/download
# Extract and run redis-server.exe
```

### 4. Install Backend Dependencies
```powershell
cd backend/services/user-service
pip install -r requirements.txt

cd ../ai-guidance
pip install -r requirements.txt

# Repeat for all services...
```

### 5. Start Services
```powershell
# Start MongoDB (if not running as service)
mongod --dbpath "C:\data\db"

# Start Redis (if not running as service)
redis-server

# Start backend services
cd backend/services/user-service
python -m uvicorn main:app --host 0.0.0.0 --port 5001 --reload

cd ../ai-guidance
python -m uvicorn main:app --host 0.0.0.0 --port 5002 --reload

# Continue for other services...
```

## 🚀 Quick Start Commands

### For Windows with winget:
```powershell
# Install dependencies
winget install Python.Python.3.11
winget install MongoDB.MongoDB
winget install Redis.Redis

# Start services
net start MongoDB
net start Redis

# Install Python packages
cd backend/services/user-service && pip install -r requirements.txt
cd ../ai-guidance && pip install -r requirements.txt
# ... continue for all services
```

### Manual Alternative:
1. Download Python from python.org
2. Download MongoDB from mongodb.com
3. Download Redis from redis.io
4. Install all and start services manually

## 📋 Service Ports
- API Gateway: 3000
- User Service: 5001
- AI Guidance: 5002
- Career Atlas: 5003
- Portfolio: 5004
- Gamification: 5005
- Simulation: 5006
- Mock Interview: 5008
- Notifications: 5009
- News Feeds: 5010

## 🔑 Still Needed
- Gemini API Key (for AI features)
- OAuth credentials (optional for social login)

Would you like me to help you install any of these components?