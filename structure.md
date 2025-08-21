# Project Structure

## Monorepo Organization

```
crypto-token-analyzer/
├── backend/                    # Node.js API server
│   ├── src/
│   │   ├── controllers/        # Express route controllers
│   │   ├── services/          # Business logic services
│   │   │   ├── ai/            # AI service communication
│   │   │   └── data/          # Data collection services
│   │   ├── models/            # Database models and schemas
│   │   ├── middleware/        # Express middleware
│   │   ├── utils/             # Utility functions
│   │   ├── jobs/              # Background job processors
│   │   └── config/            # Configuration files
│   ├── migrations/            # Database migration files
│   ├── tests/                 # Backend test files
│   └── package.json
├── ai-service/                # Python CrewAI service
│   ├── src/
│   │   ├── crews/             # CrewAI crew definitions
│   │   ├── agents/            # Individual agent implementations
│   │   ├── tools/             # Custom tools for agents
│   │   ├── api/               # FastAPI endpoints
│   │   ├── models/            # Pydantic data models
│   │   ├── config/            # Configuration files
│   │   └── utils/             # Utility functions
│   ├── tests/                 # Python service tests
│   ├── requirements.txt       # Python dependencies
│   ├── Dockerfile             # Docker configuration
│   └── main.py               # FastAPI application entry
├── mobile/                    # React Native application
│   ├── src/
│   │   ├── screens/           # Screen components
│   │   ├── components/        # Reusable UI components
│   │   ├── services/          # API client and utilities
│   │   ├── hooks/             # Custom React hooks
│   │   ├── navigation/        # Navigation configuration
│   │   └── types/             # TypeScript type definitions
│   ├── assets/                # Images, fonts, etc.
│   └── package.json
├── shared/                    # Shared TypeScript types
│   └── types/                 # Common interfaces and types
├── docker-compose.yml         # Local development services (both Node.js and Python)
└── package.json              # Root package.json
```

## Key Directories

### Backend Services Structure (Node.js)
- **controllers/**: REST API endpoint handlers (tokens, analysis, portfolio, alerts, reports)
- **services/ai/**: Communication layer with Python CrewAI service
- **services/data/**: Multi-source data collectors (RSS, social media, blockchain, market data)
- **services/realtime/**: WebSocket handlers for live updates and notifications
- **services/portfolio/**: Portfolio management and optimization logic
- **services/alerts/**: Alert system and notification management
- **services/reports/**: PDF generation and advanced analytics
- **models/**: Comprehensive database schemas and TypeScript interfaces
- **jobs/**: Bull Queue job processors for all background tasks and AI service coordination

### AI Service Structure (Python)
- **crews/**: CrewAI crew definitions and configurations
- **agents/**: 13+ individual CrewAI agent implementations
- **tools/**: Custom tools for CrewAI agents (market data, social media, blockchain, DeFi, regulatory, etc.)
- **api/**: FastAPI endpoints for analysis requests and health checks
- **models/**: Pydantic data models for request/response validation
- **config/**: AI service configuration and environment management

### Mobile App Structure
- **screens/**: Full-screen components (Login, Dashboard, Analysis, Portfolio, Alerts, Reports, Settings)
- **components/**: Reusable UI components (TokenCard, ScoreChart, TechnicalChart, PortfolioSummary, AlertCard)
- **services/**: API client, authentication, WebSocket, and notification utilities
- **hooks/**: Custom hooks for data fetching, real-time updates, and state management
- **utils/**: Helper functions for calculations, formatting, and data processing

## File Naming Conventions

### Backend (Node.js)
- Controllers: `tokenController.ts`, `analysisController.ts`, `portfolioController.ts`, `alertsController.ts`, `reportsController.ts`
- AI Services: `aiServiceClient.ts`, `analysisCoordinator.ts`, `aiHealthMonitor.ts`
- Data Services: `rssMonitorService.ts`, `socialMediaService.ts`, `blockchainService.ts`, `alertService.ts`, `reportService.ts`
- Models: `Token.ts`, `AnalysisResult.ts`, `Portfolio.ts`, `Alert.ts`, `SocialMediaData.ts`, `TechnicalAnalysis.ts`
- Jobs: `aiServiceCoordinationJob.ts`, `realTimeMonitoringJob.ts`, `portfolioUpdateJob.ts`, `alertProcessingJob.ts`

### AI Service (Python)
- Crews: `comprehensive_analysis_crew.py`, `real_time_monitoring_crew.py`, `portfolio_optimization_crew.py`
- Agents: `sentiment_agent.py`, `research_agent.py`, `vision_agent.py`, `technical_agent.py`, `market_intelligence_agent.py`, `portfolio_agent.py`, `defi_agent.py`, `regulatory_agent.py`, `cross_chain_agent.py`, `mev_agent.py`, `behavioral_agent.py`, `future_tech_agent.py`, `master_agent.py`
- Tools: `coingecko_tool.py`, `social_media_tool.py`, `blockchain_tool.py`, `defi_tool.py`, `technical_analysis_tool.py`, `pdf_tool.py`, `regulatory_tool.py`, `mev_tool.py`
- API: `analysis_endpoints.py`, `health_endpoints.py`, `agent_status_endpoints.py`

### Mobile
- Screens: `LoginScreen.tsx`, `DashboardScreen.tsx`, `AnalysisScreen.tsx`, `PortfolioScreen.tsx`, `AlertsScreen.tsx`, `ReportsScreen.tsx`
- Components: `TokenCard.tsx`, `ScoreChart.tsx`, `TechnicalChart.tsx`, `PortfolioSummary.tsx`, `AlertCard.tsx`, `ComparisonTable.tsx`
- Services: `apiClient.ts`, `authService.ts`, `websocketService.ts`, `notificationService.ts`, `portfolioService.ts`

## Configuration Management

### Environment Variables
- Database connection strings
- AI service API keys (Gemini, Hugging Face)
- Clerk authentication keys
- External API keys (CoinGecko)
- Redis connection configuration

### Config Files
- `backend/src/config/database.ts`: Database configuration
- `backend/src/config/ai.ts`: AI service configurations
- `mobile/src/config/api.ts`: API endpoint configuration

## Database Schema Location
- Migration files in `backend/migrations/`
- Model definitions in `backend/src/models/`
- Shared types in `shared/types/`

## Testing Structure
- Unit tests alongside source files: `*.test.ts`
- Integration tests in `backend/tests/integration/`
- E2E tests in `backend/tests/e2e/`
- Mobile component tests: `*.test.tsx`