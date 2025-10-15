# Project Structure

```
presenter-prep-ai/
├── frontend/                          # React TypeScript application
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── icons/
│   ├── src/
│   │   ├── components/               # Reusable UI components
│   │   │   ├── common/
│   │   │   │   ├── Button/
│   │   │   │   ├── Modal/
│   │   │   │   └── Loader/
│   │   │   ├── camera/
│   │   │   │   ├── CameraFeed.tsx
│   │   │   │   ├── CameraControls.tsx
│   │   │   │   └── CameraSettings.tsx
│   │   │   ├── audio/
│   │   │   │   ├── AudioControls.tsx
│   │   │   │   ├── VolumeIndicator.tsx
│   │   │   │   └── TranscriptionDisplay.tsx
│   │   │   ├── feedback/
│   │   │   │   ├── RealTimeFeedback.tsx
│   │   │   │   ├── FeedbackPanel.tsx
│   │   │   │   └── ScoreDisplay.tsx
│   │   │   └── analytics/
│   │   │       ├── PerformanceChart.tsx
│   │   │       ├── TrendAnalysis.tsx
│   │   │       └── SessionSummary.tsx
│   │   ├── pages/                   # Page components
│   │   │   ├── Dashboard/
│   │   │   ├── Session/
│   │   │   ├── Analytics/
│   │   │   ├── Settings/
│   │   │   └── Auth/
│   │   ├── hooks/                   # Custom React hooks
│   │   │   ├── useCamera.ts
│   │   │   ├── useAudio.ts
│   │   │   ├── useWebSocket.ts
│   │   │   └── useVision.ts
│   │   ├── services/                # API services
│   │   │   ├── api.ts
│   │   │   ├── auth.ts
│   │   │   ├── websocket.ts
│   │   │   └── vision.ts
│   │   ├── store/                   # State management
│   │   │   ├── slices/
│   │   │   │   ├── authSlice.ts
│   │   │   │   ├── sessionSlice.ts
│   │   │   │   └── feedbackSlice.ts
│   │   │   └── store.ts
│   │   ├── utils/                   # Utility functions
│   │   │   ├── constants.ts
│   │   │   ├── helpers.ts
│   │   │   └── types.ts
│   │   ├── styles/                  # Global styles
│   │   │   ├── globals.css
│   │   │   └── variables.css
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   └── setupTests.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── webpack.config.js
│
├── backend/                          # Node.js Express application
│   ├── src/
│   │   ├── controllers/             # Route handlers
│   │   │   ├── authController.ts
│   │   │   ├── sessionController.ts
│   │   │   ├── analyticsController.ts
│   │   │   └── evaluationController.ts  # Placeholder
│   │   ├── middleware/              # Express middleware
│   │   │   ├── auth.ts
│   │   │   ├── validation.ts
│   │   │   ├── errorHandler.ts
│   │   │   └── cors.ts
│   │   ├── models/                  # Database models
│   │   │   ├── User.ts
│   │   │   ├── Session.ts
│   │   │   ├── Feedback.ts
│   │   │   └── Analytics.ts
│   │   ├── routes/                  # API routes
│   │   │   ├── auth.ts
│   │   │   ├── sessions.ts
│   │   │   ├── analytics.ts
│   │   │   └── evaluation.ts        # Placeholder
│   │   ├── services/                # Business logic
│   │   │   ├── authService.ts
│   │   │   ├── sessionService.ts
│   │   │   ├── visionService.ts
│   │   │   ├── audioService.ts
│   │   │   └── evaluationService.ts # Placeholder
│   │   ├── websocket/               # WebSocket handlers
│   │   │   ├── socketHandler.ts
│   │   │   ├── visionHandler.ts
│   │   │   └── audioHandler.ts
│   │   ├── utils/                   # Utility functions
│   │   │   ├── database.ts
│   │   │   ├── logger.ts
│   │   │   ├── validation.ts
│   │   │   └── constants.ts
│   │   ├── types/                   # TypeScript type definitions
│   │   │   ├── auth.ts
│   │   │   ├── session.ts
│   │   │   ├── vision.ts
│   │   │   └── evaluation.ts        # Placeholder
│   │   ├── config/                  # Configuration files
│   │   │   ├── database.ts
│   │   │   ├── redis.ts
│   │   │   └── environment.ts
│   │   └── app.ts
│   ├── prisma/                      # Database schema and migrations
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   ├── tests/                       # Test files
│   │   ├── unit/
│   │   ├── integration/
│   │   └── e2e/
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
│
├── ai-services/                      # AI/ML processing services
│   ├── vision/                      # Computer vision service
│   │   ├── src/
│   │   │   ├── processors/
│   │   │   │   ├── poseDetection.ts
│   │   │   │   ├── gestureAnalysis.ts
│   │   │   │   └── eyeTracking.ts
│   │   │   ├── models/              # ML model files
│   │   │   ├── utils/
│   │   │   └── server.ts
│   │   ├── requirements.txt         # Python dependencies (if using Python)
│   │   └── Dockerfile
│   ├── speech/                      # Speech processing service
│   │   ├── src/
│   │   │   ├── processors/
│   │   │   │   ├── transcription.ts
│   │   │   │   ├── speechAnalysis.ts
│   │   │   │   └── contentAnalysis.ts
│   │   │   └── server.ts
│   │   └── Dockerfile
│   └── evaluation/                  # Evaluation engine (placeholder)
│       ├── src/
│       │   ├── llm/                 # LLM integration placeholder
│       │   │   ├── openai.ts
│       │   │   ├── prompts.ts
│       │   │   └── processor.ts
│       │   ├── scoring/
│       │   │   ├── algorithms.ts
│       │   │   └── aggregators.ts
│       │   └── server.ts
│       └── Dockerfile
│
├── shared/                          # Shared utilities and types
│   ├── types/                       # Common TypeScript types
│   │   ├── user.ts
│   │   ├── session.ts
│   │   ├── feedback.ts
│   │   └── analytics.ts
│   ├── utils/                       # Shared utility functions
│   │   ├── validation.ts
│   │   ├── constants.ts
│   │   └── helpers.ts
│   └── package.json
│
├── docs/                            # Documentation
│   ├── api/                         # API documentation
│   │   ├── authentication.md
│   │   ├── sessions.md
│   │   ├── analytics.md
│   │   └── evaluation.md            # Placeholder
│   ├── deployment/                  # Deployment guides
│   │   ├── docker.md
│   │   ├── kubernetes.md
│   │   └── cloud-deployment.md
│   ├── development/                 # Development guides
│   │   ├── setup.md
│   │   ├── contributing.md
│   │   └── testing.md
│   ├── implementation-plan.md
│   ├── technical-architecture.md
│   └── user-guide.md
│
├── scripts/                         # Build and deployment scripts
│   ├── build.sh
│   ├── deploy.sh
│   ├── setup-dev.sh
│   └── test.sh
│
├── config/                          # Configuration files
│   ├── docker-compose.yml
│   ├── docker-compose.dev.yml
│   ├── nginx.conf
│   └── kubernetes/
│       ├── frontend-deployment.yaml
│       ├── backend-deployment.yaml
│       └── services.yaml
│
├── .github/                         # GitHub workflows
│   └── workflows/
│       ├── ci.yml
│       ├── cd.yml
│       └── test.yml
│
├── .gitignore
├── .env.example
├── README.md
├── LICENSE
└── package.json                     # Root package.json for workspace
```

## Key Directory Explanations

### Frontend Structure
- **components/**: Organized by feature area (camera, audio, feedback, analytics)
- **pages/**: Route-level components representing full pages
- **hooks/**: Custom React hooks for reusable logic
- **services/**: API communication and external service integration
- **store/**: Redux/Zustand state management
- **utils/**: Pure utility functions and type definitions

### Backend Structure
- **controllers/**: HTTP request handlers following REST principles
- **middleware/**: Express middleware for cross-cutting concerns
- **models/**: Database models and schemas
- **routes/**: API route definitions
- **services/**: Business logic layer
- **websocket/**: Real-time communication handlers

### AI Services Structure
- **vision/**: Computer vision processing (pose, gestures, eye tracking)
- **speech/**: Audio processing and transcription
- **evaluation/**: Placeholder for LLM integration and scoring

### Shared Resources
- **shared/**: Common types and utilities used across services
- **docs/**: Comprehensive documentation
- **scripts/**: Automation scripts for common tasks
- **config/**: Deployment and infrastructure configuration

## Development Workflow

1. **Frontend Development**: React components with TypeScript
2. **Backend Development**: Node.js services with Express
3. **AI Integration**: Separate microservices for ML processing
4. **Database**: PostgreSQL with Prisma ORM
5. **Real-time**: WebSocket communication for live features
6. **Testing**: Unit, integration, and E2E tests
7. **Deployment**: Docker containers with Kubernetes orchestration

## Placeholder Components

### LLM Integration Placeholders
- `ai-services/evaluation/src/llm/`: Ready for OpenAI/Azure integration
- `backend/src/controllers/evaluationController.ts`: API endpoints for LLM features
- `frontend/src/components/feedback/`: UI components for AI-generated feedback

### Evaluation Engine Placeholders
- `ai-services/evaluation/src/scoring/`: Framework for scoring algorithms
- Database tables with `evaluation_data` and `llm_generated` fields
- Frontend components ready for displaying AI insights

This structure provides a solid foundation for the application while maintaining clear separation of concerns and scalability for future enhancements.