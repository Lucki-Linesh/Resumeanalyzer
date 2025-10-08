# 🚀 Guidora AI Platform - Complete MVP Production Build# 🚀 Guidora AI Platform - MVP Production Build



**Guidora** is a comprehensive AI-powered career guidance platform featuring microservices architecture, offering personalized career insights, portfolio management, interview preparation, AI guidance, and gamified learning experiences.Guidora is an AI-powered career guidance platform that provides personalized career insights, portfolio management, interview preparation, and gamified learning experiences.



---## ✨ Features



## 📋 Table of Contents### 🎯 Core Features

- [Features](#-features)- **AI Guidance** - Personalized career recommendations powered by AI

- [Tech Stack](#-tech-stack)- **Career Atlas** - Comprehensive career exploration tools

- [Prerequisites](#-prerequisites)- **Portfolio Management** - Professional portfolio builder and manager

- [Quick Start Guide](#-quick-start-guide)- **Interview Preparation** - Mock interviews with AI feedback

- [Project Structure](#-project-structure)- **Gamification** - Points, badges, and achievements to motivate learning

- [Configuration](#-configuration)

- [Deployment](#-deployment)### 🛠 Technical Stack

- [Troubleshooting](#-troubleshooting)- **Frontend**: React 18, TypeScript, Tailwind CSS

- [Contributing](#-contributing)- **Backend**: FastAPI, Python 3.11+

- **Database**: MongoDB, Redis

---- **AI Integration**: Google Gemini API

- **Architecture**: Microservices with API Gateway

## ✨ Features

## 🚀 Quick Start

### 🎯 Core Modules

- **🧠 AI Guidance** - AI-powered career recommendations using Google Gemini### Prerequisites

- **🗺️ Career Atlas** - Comprehensive career exploration and path planning- Node.js 18+

- **📁 Portfolio Management** - Professional portfolio builder with templates- Python 3.11+

- **🎤 Interview Preparation** - Mock interviews with AI-powered feedback- MongoDB

- **🎮 Gamification** - Points, badges, leaderboards, and achievements- Redis

- **📰 News Feeds** - Latest industry news and trends

- **🔔 Notifications** - Real-time alerts and updates### Installation

- **👤 User Management** - Authentication, profiles, and preferences

- **🔄 Simulation Service** - Career path simulations1. **Clone the repository**

   ```bash

### 🛠 Technical Stack   git clone https://github.com/Lucki-Linesh/Resumeanalyzer.git

- **Frontend**: React 18.2, React Router, Tailwind CSS, Lucide Icons   cd Resumeanalyzer

- **Backend**: Python 3.11+, FastAPI, Uvicorn   ```

- **Databases**: MongoDB, Redis

- **AI/ML**: Google Gemini API, Vertex AI2. **Install frontend dependencies**

- **Infrastructure**: Docker, Docker Compose   ```bash

- **API Gateway**: FastAPI-based centralized gateway   cd frontend

   npm install

---   ```



## 📦 Prerequisites3. **Install backend dependencies**

   ```bash

Before you begin, ensure you have the following installed:   cd backend/services/api-gateway

   pip install -r requirements.txt

### Required:   ```

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)

- **Python** (v3.11 or higher) - [Download](https://www.python.org/downloads/)4. **Configure environment**

- **MongoDB** (v5 or higher) - [Download](https://www.mongodb.com/try/download/community)   ```bash

- **Redis** (v7 or higher) - [Download](https://redis.io/download)   cp .env.example .env

   # Edit .env with your configuration

### Optional (Recommended):   ```

- **Docker** & **Docker Compose** - [Download](https://www.docker.com/get-started)

- **Git** - [Download](https://git-scm.com/downloads)### Running the Application



---1. **Start Redis** (if not running as service)

   ```bash

## 🚀 Quick Start Guide   redis-server

   ```

### Method 1: Using Docker (Recommended)

2. **Start the API Gateway**

This is the easiest way to run the entire application with all services.   ```bash

   cd backend/services/api-gateway

```bash   python src/main.py

# 1. Clone the repository   ```

git clone https://github.com/Lucki-Linesh/Resumeanalyzer.git

cd Resumeanalyzer3. **Start the Frontend**

   ```bash

# 2. Create environment file   cd frontend

cp .env.example .env   npm start

# Edit .env with your configuration (see Configuration section)   ```



# 3. Start all services with Docker Compose4. **Access the application**

docker-compose -f docker-compose-ultimate.yml up --build   - Frontend: http://localhost:3001

   - API Gateway: http://localhost:3000

# 4. Access the application

# Frontend: http://localhost:3001## 🏗 Architecture

# API Gateway: http://localhost:3000

# Individual services: ports 5001-5010```

```┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐

│   React App     │    │   API Gateway    │    │  Microservices  │

### Method 2: Manual Setup (Development)│   (Port 3001)   │◄──►│   (Port 3000)    │◄──►│   (Various)     │

└─────────────────┘    └──────────────────┘    └─────────────────┘

For development or if Docker is not available:                                │

                                ▼

#### Step 1: Setup MongoDB                       ┌──────────────────┐

                       │ Redis + MongoDB  │

```bash                       └──────────────────┘

# Windows```

# Install MongoDB from the downloaded .msi file or

# Extract mongodb.zip and run:## 📁 Project Structure

mongod --dbpath ./data/mongodb --port 27017

```

# Linux/MacGuidora/

mongod --dbpath ./data/mongodb --port 27017├── frontend/                 # React application

```│   ├── src/

│   │   ├── components/      # Reusable UI components

#### Step 2: Setup Redis│   │   ├── pages/          # Page components

│   │   ├── services/       # API services

```bash│   │   └── context/        # React context providers

# Windows (from redis folder)│   └── package.json

redis-server.exe redis.windows.conf├── backend/

│   └── services/

# Or use the batch file│       └── api-gateway/    # Central API gateway

start-redis.bat│           ├── src/

│           ├── requirements.txt

# Linux/Mac│           └── Dockerfile

redis-server├── .env                    # Environment configuration

```└── README.md

```

#### Step 3: Setup Backend Services

## 🎯 Key Features Implemented

```bash

# Navigate to backend directory### UI/UX Improvements

cd backend- ✅ Clickable logo navigation to dashboard

- ✅ Collapsible sidebar with menu toggle

# Install Python dependencies for each service- ✅ Streamlined navigation (removed profile tab)

# API Gateway- ✅ Responsive design for all screen sizes

cd services/api-gateway- ✅ Modern, clean interface with Tailwind CSS

pip install -r requirements.txt

python src/main.py### Backend Services

# Runs on http://localhost:3000- ✅ FastAPI-based API Gateway

- ✅ Health check endpoints

# In separate terminals, start other services:- ✅ Service discovery and routing

- ✅ Error handling and logging

# User Service (Port 5001)

cd services/user-service### Development Experience

pip install -r requirements.txt- ✅ Hot reload for frontend development

python src/main.py- ✅ Environment-based configuration

- ✅ ESLint and code formatting

# AI Guidance (Port 5002)- ✅ Docker support for containerization

cd services/ai-guidance

pip install -r requirements.txt## 🔧 Configuration

python src/main.py

Key environment variables in `.env`:

# Career Atlas (Port 5003)

cd services/career-atlas-service```env

pip install -r requirements.txt# Database

python src/main.pyMONGODB_URL=mongodb://localhost:27017/guidora_db

REDIS_URL=redis://localhost:6379

# Portfolio Service (Port 5004)

cd services/portfolio-service# AI Configuration

pip install -r requirements.txtGEMINI_API_KEY=your-gemini-api-key

python src/main.py

# Frontend

# Gamification (Port 5005)FRONTEND_URL=http://localhost:3001

cd services/gamification-service```

pip install -r requirements.txt

python src/main.py## 🚀 Deployment



# Simulation Service (Port 5006)### Docker Deployment

cd services/simulation-service```bash

pip install -r requirements.txt# Build and run with Docker Compose

python src/main.pydocker-compose up --build

```

# Mock Interview (Port 5008)

cd services/mock-interview### Manual Deployment

pip install -r requirements.txt1. Build frontend: `npm run build`

python src/main.py2. Deploy backend services to your preferred platform

3. Configure environment variables

# Notification Service (Port 5009)4. Set up MongoDB and Redis instances

cd services/notification-service

pip install -r requirements.txt## 🤝 Contributing

python src/main.py

1. Fork the repository

# News Feeds (Port 5010)2. Create a feature branch: `git checkout -b feature/amazing-feature`

cd services/news-feeds-service3. Commit changes: `git commit -m 'Add amazing feature'`

pip install -r requirements.txt4. Push to branch: `git push origin feature/amazing-feature`

python src/main.py5. Open a Pull Request

```

## 📜 License

#### Step 4: Setup Frontend

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```bash

# Open a new terminal## 🎉 MVP Status

cd frontend

This is the **MVP Production Build** featuring:

# Install dependencies- Complete frontend application with modern UI

npm install- Functional API Gateway

- Database integration ready

# Start development server- AI service integration architecture

npm start- Production-ready deployment configuration



# Opens automatically at http://localhost:3001---

```

**Built with ❤️ for the future of AI-powered career guidance**

#### Step 5: Access the Application- Responsive design for all devices



- **Frontend**: http://localhost:3001## Project Structure

- **API Gateway**: http://localhost:3000

- **API Health Check**: http://localhost:3000/healthThe project is split into two parts:



---### Frontend (main branch)

- Next.js with TypeScript

## 📁 Project Structure- Bootstrap for UI components

- React-dropzone for file uploads

```- Deployed on Vercel

Guidora/

├── backend/### Backend (backend branch)

│   ├── configs/- FastAPI Python backend

│   │   ├── environments/      # Environment-specific configs- Google Gemini AI integration

│   │   └── keys/             # API keys and credentials- PDF and DOCX parsing

│   │       └── Guidora-key.json- Deployed separately on Vercel

│   ├── services/

│   │   ├── api-gateway/      # Port 3000 - Central API Gateway## Setup Instructions

│   │   ├── user-service/     # Port 5001 - User management

│   │   ├── ai-guidance/      # Port 5002 - AI recommendations### Frontend Setup

│   │   ├── career-atlas-service/  # Port 5003 - Career exploration

│   │   ├── portfolio-service/     # Port 5004 - Portfolio management1. Clone the repository and checkout the main branch:

│   │   ├── gamification-service/  # Port 5005 - Gamification features```bash

│   │   ├── simulation-service/    # Port 5006 - Career simulationsgit clone https://github.com/Lucki-Linesh/Resumeanalyzer.git

│   │   ├── mock-interview/        # Port 5008 - Interview prepcd Resumeanalyzer

│   │   ├── notification-service/  # Port 5009 - Notifications```

│   │   └── news-feeds-service/    # Port 5010 - News feeds

│   ├── seed_data.py          # Database seeding script2. Install dependencies:

│   └── README.md```bash

├── frontend/cd frontend

│   ├── public/npm install

│   ├── src/```

│   │   ├── components/       # Reusable UI components

│   │   │   └── Layout.js    # Main layout with sidebar3. Create a `.env.local` file:

│   │   ├── pages/           # Page components```bash

│   │   │   ├── Dashboard.jsNEXT_PUBLIC_API_URL=your_backend_url

│   │   │   ├── AIGuidance.js```

│   │   │   ├── CareerAtlas.js

│   │   │   ├── Portfolio.js4. Run the development server:

│   │   │   ├── InterviewPrep.js```bash

│   │   │   └── Gamification.jsnpm run dev

│   │   ├── services/        # API service layer```

│   │   │   └── api.js

│   │   ├── context/         # React Context providers### Backend Setup

│   │   │   └── AuthContext.js

│   │   ├── App.js1. Switch to the backend branch:

│   │   └── index.js```bash

│   ├── package.jsongit checkout backend

│   └── tailwind.config.js```

├── data/

│   ├── mongodb/             # MongoDB data directory2. Create a Python virtual environment:

│   └── redis/              # Redis data directory```bash

├── .env                    # Environment variablescd backend

├── .gitignorepython -m venv venv

├── docker-compose-ultimate.yml  # Complete Docker setupsource venv/bin/activate  # On Windows: venv\Scripts\activate

├── docker-compose.gcp.yml      # GCP deployment config```

├── deploy_all.sh              # Deployment script

└── README.md3. Install dependencies:

``````bash

pip install -r requirements.txt

---```



## 🔧 Configuration4. Create a `.env` file:

```bash

### Environment Variables (.env)GEMINI_API_KEY=your_gemini_api_key

```

Create a `.env` file in the root directory with the following variables:

5. Run the development server:

```env```bash

# ===== APPLICATION =====uvicorn main:app --reload

NODE_ENV=development```

ENVIRONMENT=development

## Deployment

# ===== DATABASE =====

MONGODB_URL=mongodb://localhost:27017/guidora_db### Frontend Deployment (Vercel)

MONGODB_DB_NAME=guidora_db

MONGODB_MAX_CONNECTIONS=1001. Push your changes to the main branch

2. Connect your GitHub repository to Vercel

# ===== REDIS =====3. Configure the environment variables in Vercel

REDIS_URL=redis://localhost:63794. Deploy

REDIS_PASSWORD=

REDIS_MAX_CONNECTIONS=20### Backend Deployment (Vercel)

REDIS_TTL_SECONDS=3600

1. Push your changes to the backend branch

# ===== AUTHENTICATION =====2. Create a `vercel.json` file in the backend directory

JWT_SECRET=your-secure-jwt-secret-key-here3. Connect your GitHub repository to Vercel

JWT_ALGORITHM=HS2564. Configure the environment variables in Vercel

JWT_EXPIRATION_MINUTES=14405. Deploy

SESSION_SECRET=your-secure-session-secret-here

## Environment Variables

# ===== OAUTH (Optional) =====

GOOGLE_CLIENT_ID=your-google-client-id### Frontend (.env.local)

GOOGLE_CLIENT_SECRET=your-google-client-secret- NEXT_PUBLIC_API_URL: URL of your deployed backend

GITHUB_CLIENT_ID=your-github-client-id

GITHUB_CLIENT_SECRET=your-github-client-secret### Backend (.env)

- GEMINI_API_KEY: Your Google Gemini API key
# ===== AI CONFIGURATION =====
GOOGLE_PROJECT_ID=your-gcp-project-id
GOOGLE_LOCATION=us-central1
GOOGLE_APPLICATION_CREDENTIALS=./backend/configs/keys/Guidora-key.json
GEMINI_API_KEY=your-gemini-api-key

# ===== FRONTEND =====
FRONTEND_URL=http://localhost:3001
ALLOWED_ORIGINS=http://localhost:3001,http://localhost:4000

# ===== PERFORMANCE =====
MAX_RESUME_SIZE_MB=10
RATE_LIMIT_PER_MINUTE=60
GENAI_TIMEOUT_SECONDS=60

# ===== LOGGING =====
LOG_LEVEL=INFO
LOG_FORMAT=json
```

### Google Cloud Setup (For AI Features)

1. Create a Google Cloud Project
2. Enable the following APIs:
   - Vertex AI API
   - Generative Language API
3. Create a service account
4. Download the JSON key file
5. Place it at: `backend/configs/keys/Guidora-key.json`
6. Get a Gemini API key from Google AI Studio

---

## 🌐 Deployment

### Docker Deployment (Production)

```bash
# Build and deploy all services
docker-compose -f docker-compose-ultimate.yml up --build -d

# View logs
docker-compose -f docker-compose-ultimate.yml logs -f

# Stop all services
docker-compose -f docker-compose-ultimate.yml down
```

### GCP Deployment

```bash
# Use the GCP-specific compose file
docker-compose -f docker-compose.gcp.yml up --build

# Or use the deployment script
chmod +x deploy_all.sh
./deploy_all.sh
```

### Manual Production Deployment

1. **Frontend Build**:
   ```bash
   cd frontend
   npm run build
   # Deploy the build/ folder to your hosting service
   ```

2. **Backend Services**:
   - Deploy each service to your preferred platform (AWS, GCP, Azure, etc.)
   - Ensure all services can communicate via internal networking
   - Set up environment variables on the platform

3. **Databases**:
   - Set up MongoDB cluster (MongoDB Atlas recommended)
   - Set up Redis instance (AWS ElastiCache, Redis Cloud, etc.)

---

## 🎯 Key Features & Usage

### UI/UX Features
✅ **Clickable Logo** - Navigate to dashboard by clicking Guidora logo  
✅ **Collapsible Sidebar** - Toggle sidebar with hamburger menu  
✅ **Streamlined Navigation** - Clean interface without clutter  
✅ **Responsive Design** - Works on desktop, tablet, and mobile  
✅ **Modern Styling** - Tailwind CSS with smooth animations

### API Endpoints

**API Gateway** (`http://localhost:3000`):
- `GET /` - Service info
- `GET /health` - Health check
- `GET /api/{service_name}/{path}` - Proxy to microservices

**Individual Services**:
- Each service has its own `/health` endpoint
- Swagger docs available at `/docs` for each service

---

## 🐛 Troubleshooting

### Common Issues

**1. Port Already in Use**
```bash
# Windows - Kill process on port
netstat -ano | findstr :<PORT>
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :<PORT>
kill -9 <PID>
```

**2. MongoDB Connection Failed**
- Ensure MongoDB is running: `mongod --version`
- Check connection string in `.env`
- Create data directory: `mkdir -p data/mongodb`

**3. Redis Connection Failed**
- Ensure Redis is running: `redis-cli ping` (should return PONG)
- Check Redis is on port 6379
- Windows: Use `redis-server.exe` from redis folder

**4. Frontend Build Errors**
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

**5. Python Import Errors**
```bash
# Ensure you're in the correct directory
cd backend/services/<service-name>
pip install -r requirements.txt --upgrade
```

**6. Docker Issues**
```bash
# Remove all containers and rebuild
docker-compose down -v
docker-compose up --build
```

---

## 🧪 Testing

### Run Tests

```bash
# Backend tests
cd backend/services/<service-name>
pytest tests/

# Frontend tests
cd frontend
npm test
```

---

## 📊 Service Ports Reference

| Service | Port | Description |
|---------|------|-------------|
| Frontend | 3001 | React Application |
| API Gateway | 3000 | Central API Gateway |
| User Service | 5001 | Authentication & User Management |
| AI Guidance | 5002 | AI-powered recommendations |
| Career Atlas | 5003 | Career exploration |
| Portfolio Service | 5004 | Portfolio management |
| Gamification | 5005 | Points, badges, achievements |
| Simulation | 5006 | Career path simulations |
| Mock Interview | 5008 | Interview preparation |
| Notifications | 5009 | Real-time notifications |
| News Feeds | 5010 | Industry news aggregation |
| MongoDB | 27017 | Database |
| Redis | 6379 | Caching & Sessions |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add some AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🎉 MVP Status

✅ **Complete Production Build** featuring:
- Full microservices architecture
- Modern React frontend
- FastAPI backend services
- MongoDB & Redis integration
- AI/ML capabilities
- Docker containerization
- Production-ready deployment configs

---

## 📞 Support

For issues and questions:
- Create an [Issue](https://github.com/Lucki-Linesh/Resumeanalyzer/issues)
- Check the [Troubleshooting](#-troubleshooting) section
- Review service logs for detailed error information

---

## 🙏 Acknowledgments

- Google Gemini AI for AI capabilities
- FastAPI for the backend framework
- React team for the frontend framework
- All open-source contributors

---

**Built with ❤️ for the future of AI-powered career guidance**

🌟 **Star this repo if you find it helpful!** 🌟