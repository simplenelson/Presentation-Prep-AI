# Getting Started - Local Development

This guide will help you set up the Presenter Prep AI application for local development.

## Prerequisites

Before starting, make sure you have the following installed:

1. **Node.js** (v18.0.0 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` and `npm --version`

2. **Docker Desktop**
   - Download from: https://www.docker.com/products/docker-desktop/
   - Required for PostgreSQL and Redis databases

3. **Git**
   - Download from: https://git-scm.com/
   - For version control

## Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install

# Return to root
cd ..
```

### 2. Set Up Environment Variables

```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your settings (most defaults should work for local development)
```

### 3. Start Database Services

```bash
# Start PostgreSQL and Redis using Docker
npm run docker:dev

# Wait for services to be healthy (about 30 seconds)
```

### 4. Set Up Database

```bash
# Run database migrations and seed data
cd backend
npm run db:generate
npm run db:migrate
npm run db:seed
cd ..
```

### 5. Start Development Servers

```bash
# Start both frontend and backend in development mode
npm run dev
```

This will start:
- Frontend development server: http://localhost:3000
- Backend API server: http://localhost:8000
- WebSocket server: ws://localhost:8000

## Development Workflow

### Frontend Development
- React app runs on http://localhost:3000
- Hot reload enabled for instant updates
- TypeScript compilation and linting

### Backend Development
- Express server runs on http://localhost:8000
- Auto-restart with ts-node-dev
- API endpoints available at http://localhost:8000/api/

### Database Management
```bash
# View database in browser
cd backend && npm run db:studio

# Reset database
cd backend && npm run db:reset

# Create new migration
cd backend && npx prisma migrate dev --name migration_name
```

## Testing the Application

1. Open http://localhost:3000 in your browser
2. Click "Start Practicing" to begin a session
3. Allow camera and microphone permissions when prompted
4. Click "Start Camera" to enable video feed
5. Click "Start Recording" to begin practice session

## Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend
- `npm run build` - Build both applications
- `npm run test` - Run all tests
- `npm run lint` - Lint all code
- `npm run docker:dev` - Start database services

### Frontend (`cd frontend`)
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run lint` - Lint code

### Backend (`cd backend`)
- `npm run dev` - Start development server
- `npm run build` - Build TypeScript
- `npm test` - Run tests
- `npm run db:studio` - Open database browser

## Project Structure

```
presenter-prep-ai/
├── frontend/          # React TypeScript app
├── backend/           # Node.js Express API
├── docs/             # Documentation
├── package.json      # Root package configuration
└── docker-compose.dev.yml  # Local database services
```

## Troubleshooting

### Port Conflicts
If ports 3000, 8000, 5432, or 6379 are in use:
1. Stop conflicting services
2. Or modify ports in `.env` and `docker-compose.dev.yml`

### Database Connection Issues
```bash
# Check if database is running
docker ps

# Restart database services
npm run docker:down
npm run docker:dev
```

### Permission Issues
- Make sure Docker Desktop is running
- On Windows, run terminal as Administrator if needed
- Check camera/microphone permissions in browser

### Module Not Found Errors
```bash
# Clean and reinstall dependencies
npm run clean
npm install
```

## Features Currently Available

### ✅ Working Features
- Dashboard with session overview
- Camera feed access and display
- Basic session recording controls
- Real-time WebSocket communication
- Mock feedback display
- Session timer and status indicators

### 🔄 In Development
- Computer vision analysis
- Speech-to-text transcription
- Real feedback algorithms
- Session storage and playback

### 📋 Planned Features
- LLM integration for content analysis
- Advanced analytics dashboard
- User authentication
- Session history and progress tracking

## Need Help?

1. Check this documentation first
2. Look at the implementation plan in `docs/implementation-plan.md`
3. Review the technical architecture in `docs/technical-architecture.md`
4. Check for open issues in the project

## Next Steps

Once you have the local environment running:
1. Explore the codebase structure
2. Review the implementation plan
3. Start with Phase 2 development tasks
4. Begin implementing computer vision features