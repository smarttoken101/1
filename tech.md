# Technology Stack

## Backend Architecture

### Core Technologies
- **API Server**: Node.js with TypeScript and Express.js
- **AI Service**: Python 3.11+ with FastAPI and CrewAI framework
- **Database**: PostgreSQL with Redis for caching (shared between services)
- **Queue System**: Bull Queue for background job processing
- **Authentication**: Clerk SDK for user management
- **Service Communication**: HTTP/REST between Node.js and Python services

### AI Service Integrations
- **CrewAI Framework**: Python-based multi-agent orchestration with 13+ specialized agents
- **Google Gemini 2.0 Flash**: Research, vision, technical, market intelligence, portfolio, DeFi, regulatory, cross-chain, MEV, behavioral, future-tech, and master synthesis agents
- **Hugging Face Transformers**: Advanced sentiment analysis (finbert, cryptobert, social media models)
- **Ensemble AI Models**: Multiple model combination for improved accuracy and confidence scoring

### External API Integrations
- **Market Data**: CoinGecko, CoinMarketCap, multiple exchange APIs for real-time data
- **Social Media**: Twitter/X API, Reddit API, Discord webhooks for sentiment tracking
- **Blockchain Data**: Etherscan, BSCScan, Polygonscan for on-chain analysis
- **DeFi Protocols**: DefiLlama, Uniswap, Compound, Aave APIs for yield and liquidity data
- **News Sources**: Multiple RSS feeds, crypto news APIs, press release aggregators

### Data Collection & Processing
- **RSS Parsing**: `rss-parser` library for multi-source feed monitoring
- **Web Scraping**: Puppeteer for dynamic content extraction and social media monitoring
- **PDF Processing**: Advanced PDF parsing utilities for whitepaper and document analysis
- **Real-Time Data**: WebSocket connections for live price feeds and market data
- **Blockchain Analysis**: Web3.js/Ethers.js for on-chain data collection
- **Social Media Monitoring**: Real-time Twitter/X, Reddit, Discord sentiment tracking
- **Technical Analysis**: TradingView widgets and custom TA libraries

## Frontend Architecture

### Mobile Application
- **Framework**: React Native with Expo
- **Navigation**: React Navigation with deep linking
- **State Management**: React Query for API state, Zustand for local state
- **Authentication**: Clerk SDK for React Native
- **Charts & Visualization**: TradingView charts, Victory.js, D3.js for advanced analytics
- **Real-Time Updates**: WebSocket integration for live data
- **Push Notifications**: Expo Notifications for alerts and market updates
- **Offline Support**: React Query persistence and local caching

## Development Environment

### Local Setup
```bash
# Database and services setup
docker-compose up -d postgres redis

# Install all dependencies (uses UV for Python)
npm run install:all

# Start both Node.js API and Python AI service
npm run dev

# Or start services individually:
npm run dev:backend    # Node.js API server
npm run dev:ai         # Python CrewAI service (with UV)
npm run dev:mobile     # React Native mobile app
```

### Documentation and Research
- **Context7 MCP**: Use for up-to-date documentation on all external libraries
- **UV Package Manager**: Fast Python dependency management and virtual environments
- **Real-time Documentation**: Always verify current API patterns before implementation

### Common Commands
```bash
# Database migrations
npm run migrate:up
npm run migrate:down

# Testing
npm test                    # All tests (Node.js + Python)
npm run test:backend       # Node.js unit tests
npm run test:ai            # Python AI service tests
npm run test:integration   # Integration tests (cross-service)
npm run test:e2e          # End-to-end tests

# Build and deployment
npm run build              # Build all services
npm run build:backend     # Node.js backend build
npm run build:ai          # Python AI service build
cd mobile && expo build   # Mobile app build

# Service management
npm run ai:start          # Start Python AI service
npm run ai:stop           # Stop Python AI service
npm run services:health   # Check all service health
```

## Architecture Patterns

### CrewAI Agent Orchestration (Python Service)
- Multi-agent crews coordinate 13+ specialized AI agents in dedicated Python service
- Task-based execution with automatic dependency management through CrewAI framework
- Built-in error handling and retry mechanisms through CrewAI
- Agent memory and context sharing for consistent analysis
- Service communication with Node.js API for data exchange and result delivery

### Data Flow
- RSS feeds → Node.js data collection → Sentiment analysis → Database storage
- Token requests → Node.js API → Python CrewAI service → Multi-agent analysis → Master synthesis → Node.js API → Client response
- Background job processing for data collection and crew execution coordination
- Service-to-service communication for AI orchestration

### Error Handling
- CrewAI framework handles agent failures and task retries in Python service
- Service communication error handling with retry logic and circuit breakers
- Graceful degradation with partial crew results and cached data fallbacks
- Comprehensive logging with Winston (Node.js) and Python logging
- Health checks for all external services, agent availability, and service connectivity