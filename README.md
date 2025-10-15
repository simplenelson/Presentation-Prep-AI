# Presenter Prep AI

A web application designed to help users improve their presentation skills through live vision analysis, speech transcription, and AI-powered evaluation.

## Overview

This application provides real-time feedback on presentation performance by:
- Capturing live video to analyze body language, gestures, and visual presence
- Transcribing speech in real-time to analyze content and delivery
- Providing evaluation and feedback (placeholder for LLM integration)
- Offering personalized recommendations for improvement

## Features

### Core Features
- **Live Video Analysis**: Real-time computer vision for posture, gestures, and eye contact
- **Speech Transcription**: Live audio-to-text conversion with timing analysis
- **Presentation Recording**: Save and review past presentations
- **Performance Dashboard**: Visual analytics and progress tracking
- **Evaluation Engine**: AI-powered feedback system (LLM integration placeholder)

### Future Enhancements
- Multi-language support
- Advanced emotion detection
- Audience simulation modes
- Integration with presentation software
- Mobile companion app

## Technology Stack

### Frontend
- **Framework**: React with TypeScript
- **UI Library**: Material-UI or Tailwind CSS
- **State Management**: Redux Toolkit or Zustand
- **WebRTC**: For camera/microphone access
- **Charts**: Chart.js or D3.js for analytics

### Backend
- **Runtime**: Node.js with Express
- **Database**: PostgreSQL with Prisma ORM
- **Real-time**: Socket.io for live communication
- **File Storage**: AWS S3 or local storage for recordings
- **API**: RESTful with GraphQL consideration

### AI/ML Services
- **Computer Vision**: MediaPipe or TensorFlow.js
- **Speech Recognition**: Web Speech API or Azure Cognitive Services
- **LLM Integration**: OpenAI GPT-4 or Azure OpenAI (placeholder)
- **Evaluation Engine**: Custom scoring algorithms (placeholder)

### Infrastructure
- **Deployment**: Docker containers
- **Hosting**: AWS, Azure, or Vercel
- **CDN**: CloudFront or similar
- **Monitoring**: Application Insights or similar

## Getting Started

### Prerequisites
- Node.js 18+ 
- Docker Desktop
- Git

### Quick Setup
```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env

# 3. Start database services
npm run docker:dev

# 4. Start development servers
npm run dev
```

### Detailed Setup
See [Setup Guide](docs/setup-guide.md) for complete installation instructions.

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Database**: PostgreSQL on port 5432

## Development Phases

See `docs/implementation-plan.md` for detailed development timeline and milestones.

## Contributing

Please read our contributing guidelines before submitting pull requests.

## License

MIT License - see LICENSE file for details.