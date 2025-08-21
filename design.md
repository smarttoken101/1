# Design Document

## Overview

The Crypto Token Analyzer is designed as an orchestration platform that integrates existing AI services and agents to provide comprehensive cryptocurrency analysis. The system follows a microservices-like architecture where each component has a specific responsibility, and the main application acts as a coordinator between various AI services, data sources, and the user interface.

The design emphasizes minimal custom development by leveraging existing AI APIs and services, focusing on integration, data flow management, and user experience rather than building AI capabilities from scratch.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend Layer"
        RN[React Native App]
    end
    
    subgraph "API Gateway Layer"
        API[Node.js API Server]
    end
    
    subgraph "Data Collection Layer"
        RSS[RSS Feed Monitor]
        COIN[CoinGecko Collector]
        WEB[Web Scraper]
        TASK[Task Queue Manager]
    end
    
    subgraph "AI Orchestration Layer (Python)"
        CREW[CrewAI Service]
        FASTAPI[FastAPI Server]
    end
    
    subgraph "CrewAI Agents"
        SENT[Sentiment Agent]
        RESEARCH[Research Agent]
        VISION[Vision Agent]
        TECH[Technical Agent]
        MARKET[Market Intelligence Agent]
        PORTFOLIO[Portfolio Agent]
        DEFI[DeFi Agent]
        REG[Regulatory Agent]
        CROSS[Cross-Chain Agent]
        MEV[MEV Agent]
        BEHAV[Behavioral Agent]
        FUTURE[Future-Tech Agent]
        MASTER[Master Agent]
    end
    
    subgraph "Data Layer"
        DB[(PostgreSQL Database)]
        CACHE[(Redis Cache)]
    end
    
    subgraph "External Services"
        CLERK[Clerk Auth]
        FEEDS[RSS Feeds]
        GECKO[CoinGecko API]
        GEMINI[Google Gemini 2.0]
        HF[Hugging Face]
        SOCIAL[Social Media APIs]
    end
    
    RN --> API
    API --> TASK
    API --> CREW
    TASK --> RSS
    TASK --> COIN
    TASK --> WEB
    RSS --> DB
    COIN --> DB
    WEB --> DB
    API --> CACHE
    CREW --> SENT
    CREW --> RESEARCH
    CREW --> VISION
    CREW --> TECH
    CREW --> MARKET
    CREW --> PORTFOLIO
    CREW --> DEFI
    CREW --> REG
    CREW --> CROSS
    CREW --> MEV
    CREW --> BEHAV
    CREW --> FUTURE
    CREW --> MASTER
    API --> CLERK
    RSS --> FEEDS
    COIN --> GECKO
    CREW --> GEMINI
    CREW --> HF
    CREW --> SOCIAL
    CREW --> DB
```

### Component Architecture

The system is built around a hybrid microservices architecture with four core principles:
1. **Service Separation**: Node.js for API/data, Python for AI orchestration
2. **CrewAI Integration**: Native Python CrewAI framework for multi-agent coordination
3. **Data-Driven Analysis**: Collect and structure data for AI services to consume
4. **Minimal Custom Logic**: Focus on integration and user experience

### Service Communication

The architecture uses HTTP/REST communication between the Node.js API server and Python CrewAI service:

```mermaid
sequenceDiagram
    participant Mobile as React Native App
    participant API as Node.js API Server
    participant AI as Python CrewAI Service
    participant DB as PostgreSQL Database
    
    Mobile->>API: Request Token Analysis
    API->>DB: Fetch Token Data & News
    API->>AI: Send Analysis Request + Data
    AI->>AI: Execute CrewAI Multi-Agent Analysis
    AI->>DB: Store Individual Agent Results
    AI->>API: Return Final Analysis Result
    API->>DB: Store Final Result
    API->>Mobile: Return Analysis Response
```

## Components and Interfaces

### 1. React Native Frontend

**Purpose**: Mobile-first user interface for token analysis requests and results display

**Key Features**:
- Token search and analysis request interface
- Real-time analysis progress tracking
- Comprehensive report visualization with charts
- Historical analysis browsing
- User authentication integration

**Technology Stack**:
- React Native with Expo
- React Navigation for routing
- React Query for API state management
- Chart.js or Victory for data visualization
- Clerk SDK for authentication

### 2. Node.js API Server

**Purpose**: RESTful API gateway that handles client requests, data collection, and coordinates with AI service

**Key Endpoints**:
```
POST /api/auth/login          # User authentication
GET  /api/tokens/search       # Token search
POST /api/analysis/request    # Request token analysis (delegates to AI service)
GET  /api/analysis/:id        # Get analysis results
GET  /api/analysis/history    # User's analysis history
GET  /api/health             # System health check
GET  /api/ai/health          # AI service health check
```

**Technology Stack**:
- Express.js with TypeScript
- Axios for AI service communication
- Clerk middleware for authentication
- Bull Queue for background job management
- Winston for logging
- Knex.js for database operations

### 3. Python CrewAI Service

**Purpose**: Dedicated AI orchestration service using CrewAI framework for multi-agent analysis

**Key Endpoints**:
```
POST /analyze                 # Execute CrewAI analysis
GET  /health                 # Service health check
GET  /agents/status          # Agent availability status
POST /agents/test            # Test individual agents
```

**Technology Stack**:
- FastAPI with Python 3.11+
- CrewAI framework for agent orchestration
- Google Gemini 2.0 Flash integration
- Hugging Face Transformers
- SQLAlchemy for database operations
- Pydantic for data validation

### 4. CrewAI Agent Orchestration System

**Purpose**: CrewAI-based multi-agent system that coordinates specialized AI agents for comprehensive token analysis

**Core Architecture**:
- CrewAI crew with specialized agents for different analysis aspects
- Task-based coordination with automatic data flow between agents
- Built-in error handling and retry mechanisms through CrewAI framework
- Agent memory and context sharing for consistent analysis

**CrewAI Agent Definitions**:

#### Sentiment Analysis Agent
- **Role**: "Crypto Sentiment Analyst"
- **Goal**: "Analyze news sentiment and social media buzz for cryptocurrency tokens"
- **Tools**: 
  - Hugging Face sentiment analysis tool (finbert, cryptobert models)
  - News database query tool
  - Social media analysis tool (Twitter/X, Reddit, Discord)
  - Influencer impact tracking tool
- **Tasks**: Process news articles, analyze social sentiment, track influencer impact, generate sentiment score (0-100)

#### Research Analysis Agent
- **Role**: "Cryptocurrency Research Analyst"
- **Goal**: "Conduct comprehensive research on tokenomics, market position, and fundamentals"
- **Tools**:
  - CoinGecko API tool
  - Web scraping tool
  - Market data analysis tool
  - Competitive intelligence tool
  - Developer activity tracker
- **Tasks**: Analyze tokenomics, evaluate market position, assess competitive landscape, track development activity
- **LLM**: Google Gemini 2.0 Flash

#### Vision Analysis Agent
- **Role**: "Document and Visual Content Analyst"
- **Goal**: "Analyze whitepapers, charts, and visual content for technical insights"
- **Tools**:
  - PDF processing tool
  - Image analysis tool (Gemini Vision)
  - Document extraction tool
  - Chart pattern recognition tool
- **Tasks**: Process whitepapers, analyze charts and infographics, extract technical insights, identify patterns
- **LLM**: Google Gemini 2.0 Flash with vision capabilities

#### Technical Analysis Agent
- **Role**: "Technical Analysis Specialist"
- **Goal**: "Perform comprehensive technical analysis and identify trading opportunities"
- **Tools**:
  - Chart pattern recognition tool
  - Support/resistance level detector
  - Technical indicator calculator
  - Backtesting engine
- **Tasks**: Identify chart patterns, calculate technical levels, generate trading signals, validate historical accuracy
- **LLM**: Google Gemini 2.0 Flash with technical analysis expertise

#### Market Intelligence Agent
- **Role**: "Real-Time Market Monitor"
- **Goal**: "Monitor market conditions and identify opportunities in real-time"
- **Tools**:
  - Price movement detector
  - Volume spike analyzer
  - Arbitrage opportunity scanner
  - Market trend identifier
- **Tasks**: Track price movements, detect volume anomalies, find arbitrage opportunities, identify market trends
- **LLM**: Google Gemini 2.0 Flash with market analysis focus

#### Portfolio Management Agent
- **Role**: "Portfolio Optimization Specialist"
- **Goal**: "Provide portfolio management and risk optimization recommendations"
- **Tools**:
  - Portfolio tracker
  - Risk assessment calculator
  - Rebalancing optimizer
  - Performance analytics engine
- **Tasks**: Track portfolio performance, calculate risk metrics, suggest rebalancing, analyze recommendation accuracy
- **LLM**: Google Gemini 2.0 Flash with portfolio management expertise

#### DeFi Analysis Agent
- **Role**: "DeFi Protocol Analyst"
- **Goal**: "Analyze DeFi protocols and on-chain metrics for comprehensive evaluation"
- **Tools**:
  - On-chain data analyzer
  - DeFi protocol scanner
  - Yield farming calculator
  - Liquidity analysis tool
- **Tasks**: Analyze blockchain metrics, evaluate DeFi opportunities, calculate yields, assess protocol risks
- **LLM**: Google Gemini 2.0 Flash with DeFi expertise

#### Regulatory Intelligence Agent
- **Role**: "Regulatory Compliance Analyst"
- **Goal**: "Monitor and analyze regulatory developments and compliance risks across jurisdictions"
- **Tools**:
  - Legal document analyzer
  - Regulatory news scanner
  - Jurisdiction compliance mapper
  - Regulatory impact predictor
  - Compliance deadline tracker
- **Tasks**: Analyze regulatory news, assess compliance risks, predict regulatory impact, track legal developments
- **LLM**: Google Gemini 2.0 Flash with legal and regulatory expertise

#### Cross-Chain Analysis Agent
- **Role**: "Multi-Chain Infrastructure Analyst"
- **Goal**: "Analyze cross-chain opportunities and interoperability risks across blockchain ecosystems"
- **Tools**:
  - Bridge security scanner
  - Cross-chain liquidity analyzer
  - Interoperability protocol tracker
  - Cross-chain arbitrage detector
  - Bridge reliability assessor
- **Tasks**: Evaluate bridge security, identify cross-chain opportunities, assess interoperability risks, monitor bridge incidents
- **LLM**: Google Gemini 2.0 Flash with blockchain infrastructure expertise

#### MEV Analysis Agent
- **Role**: "Market Microstructure Specialist"
- **Goal**: "Detect MEV activity and analyze market manipulation patterns for optimal trading strategies"
- **Tools**:
  - MEV activity detector
  - Sandwich attack identifier
  - Market maker behavior analyzer
  - Flashloan attack monitor
  - Gas price optimizer
- **Tasks**: Detect MEV extraction, identify manipulation patterns, calculate hidden costs, recommend optimal trading timing
- **LLM**: Google Gemini 2.0 Flash with advanced trading and MEV expertise

#### Behavioral Psychology Agent
- **Role**: "Market Psychology Analyst"
- **Goal**: "Analyze crowd behavior and emotional market drivers using behavioral finance principles"
- **Tools**:
  - Fear/greed calculator
  - Crowd sentiment analyzer
  - Behavioral pattern detector
  - Cognitive bias identifier
  - Market psychology tracker
- **Tasks**: Analyze market psychology, detect behavioral patterns, identify cognitive biases, provide behavioral coaching
- **LLM**: Google Gemini 2.0 Flash with behavioral finance and psychology expertise

#### Future-Tech Security Agent
- **Role**: "Future-Proof Technology Analyst"
- **Goal**: "Analyze emerging technology risks and quantum-resistant security for long-term viability"
- **Tools**:
  - Quantum threat analyzer
  - Cryptographic standard tracker
  - Technology obsolescence detector
  - Security vulnerability scanner
  - Post-quantum readiness assessor
- **Tasks**: Assess quantum resistance, evaluate technology risks, analyze security vulnerabilities, predict tech obsolescence
- **LLM**: Google Gemini 2.0 Flash with cryptography and emerging technology expertise

#### Master Investment Agent
- **Role**: "Senior Investment Advisor"
- **Goal**: "Synthesize all analysis into comprehensive investment recommendations"
- **Tools**:
  - Multi-model ensemble combiner
  - Risk assessment tool
  - Historical data analysis tool
  - Investment recommendation generator
  - Confidence scoring calculator
- **Tasks**: Combine all agent outputs, generate final recommendation, assess risk levels, calculate confidence scores
- **LLM**: Google Gemini 2.0 Flash with comprehensive investment analysis prompt

**CrewAI Workflow**:
1. **Parallel Analysis Phase**: Sentiment, Research, Vision, Technical, Market Intelligence, DeFi, Regulatory, Cross-Chain, MEV, Behavioral, and Future-Tech agents run concurrently
2. **Specialized Risk Assessment**: Regulatory, MEV, and Future-Tech agents provide specialized risk analysis
3. **Cross-Chain Optimization**: Cross-Chain agent identifies multi-chain opportunities and risks
4. **Behavioral Context**: Behavioral Psychology agent provides market sentiment and crowd behavior context
5. **Portfolio Integration**: Portfolio Management agent processes all results for personalized recommendations
6. **Master Synthesis**: Master Investment agent combines all 12+ agent outputs using advanced ensemble methods
7. **Real-Time Updates**: Market Intelligence and MEV agents continuously monitor and update analysis
8. **Context Sharing**: All agents share findings through CrewAI's advanced memory system
9. **Error Handling**: CrewAI handles agent failures and task retries automatically
10. **Continuous Learning**: System learns from outcomes, regulatory changes, and user feedback to improve future analysis

### 5. Data Collection Services

#### RSS Feed Monitor
**Purpose**: Continuously monitor configured RSS feeds for crypto news and perform real-time sentiment analysis

**Implementation**:
- Node.js service using `rss-parser` library
- Configurable feed list stored in database
- Duplicate detection using content hashing
- Real-time sentiment analysis using Hugging Face models
- Automatic sentiment scoring and storage in database
- Continuous monitoring with configurable intervals

#### CoinGecko Data Collector
**Purpose**: Fetch comprehensive token data from CoinGecko API

**Data Points Collected**:
- Basic token information (name, symbol, price)
- Market data (market cap, volume, price history)
- Social media links and community data
- Developer activity metrics
- Website and whitepaper URLs

#### Web Scraper Service
**Purpose**: Extract additional content from token websites and documents

**Implementation**:
- Puppeteer for dynamic content scraping
- PDF parsing for whitepaper analysis
- Rate limiting and respectful crawling
- Content sanitization and storage

### 6. Service Communication Interfaces

#### Node.js to Python AI Service

**Analysis Request Interface**:
```typescript
interface AIAnalysisRequest {
  tokenSymbol: string;
  userId: string;
  forceRefresh?: boolean;
  dataContext: {
    tokenData: TokenData;
    newsArticles: NewsArticle[];
    socialMediaData: SocialMediaData[];
    marketData: MarketData;
    technicalData?: TechnicalData;
  };
}
```

**Analysis Response Interface**:
```typescript
interface AIAnalysisResponse {
  analysisId: string;
  tokenSymbol: string;
  overallScore: number;
  recommendation: 'Strong Buy' | 'Buy' | 'Hold' | 'Sell' | 'Strong Sell';
  confidence: number;
  individualScores: {
    sentiment: AgentResult;
    research: AgentResult;
    vision: AgentResult;
    technical: AgentResult;
    marketIntelligence: AgentResult;
    portfolio: AgentResult;
    defi: AgentResult;
    regulatory: AgentResult;
    crossChain: AgentResult;
    mev: AgentResult;
    behavioral: AgentResult;
    futureTech: AgentResult;
  };
  masterAnalysis: AgentResult;
  riskAssessment: RiskAssessment;
  executionTime: number;
  agentExecutionDetails: AgentExecutionLog[];
}
```

#### Python AI Service Internal Structure

**CrewAI Configuration**:
```python
# ai-service/src/crews/comprehensive_analysis_crew.py
from crewai import Crew, Agent, Task
from src.agents import (
    SentimentAgent, ResearchAgent, VisionAgent, TechnicalAgent,
    MarketIntelligenceAgent, PortfolioAgent, DeFiAgent,
    RegulatoryAgent, CrossChainAgent, MEVAgent,
    BehavioralAgent, FutureTechAgent, MasterAgent
)

class ComprehensiveAnalysisCrew:
    def __init__(self):
        self.agents = self._create_agents()
        self.tasks = self._create_tasks()
        self.crew = Crew(
            agents=list(self.agents.values()),
            tasks=self.tasks,
            verbose=True,
            memory=True
        )
```

### 7. Local Database Schema

**Technology**: PostgreSQL with Redis for caching

**Core Tables**:

```sql
-- Users table (synced with Clerk)
users (
  id UUID PRIMARY KEY,
  clerk_id VARCHAR UNIQUE,
  email VARCHAR,
  created_at TIMESTAMP
)

-- Tokens table
tokens (
  id UUID PRIMARY KEY,
  symbol VARCHAR,
  name VARCHAR,
  coingecko_id VARCHAR,
  website_url VARCHAR,
  whitepaper_url VARCHAR,
  social_links JSONB,
  last_updated TIMESTAMP
)

-- News articles table
news_articles (
  id UUID PRIMARY KEY,
  title VARCHAR,
  content TEXT,
  source VARCHAR,
  published_at TIMESTAMP,
  url VARCHAR UNIQUE,
  content_hash VARCHAR,
  sentiment_score DECIMAL(5,2),
  sentiment_confidence DECIMAL(5,2),
  sentiment_model VARCHAR,
  processed_at TIMESTAMP
)

-- Analysis results table
analysis_results (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  token_id UUID REFERENCES tokens(id),
  sentiment_score INTEGER,
  research_score INTEGER,
  vision_score INTEGER,
  technical_score INTEGER,
  market_intelligence_score INTEGER,
  defi_score INTEGER,
  portfolio_fit_score INTEGER,
  final_score INTEGER,
  recommendation VARCHAR,
  confidence_score DECIMAL(5,2),
  detailed_analysis JSONB,
  created_at TIMESTAMP
)

-- User portfolios table
user_portfolios (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  token_id UUID REFERENCES tokens(id),
  quantity DECIMAL(20,8),
  average_cost DECIMAL(20,8),
  current_value DECIMAL(20,8),
  last_updated TIMESTAMP
)

-- Price alerts table
price_alerts (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  token_id UUID REFERENCES tokens(id),
  alert_type VARCHAR, -- 'price_above', 'price_below', 'volume_spike', 'trend_change'
  threshold_value DECIMAL(20,8),
  is_active BOOLEAN,
  created_at TIMESTAMP
)

-- Social media data table
social_media_data (
  id UUID PRIMARY KEY,
  token_id UUID REFERENCES tokens(id),
  platform VARCHAR, -- 'twitter', 'reddit', 'discord'
  content TEXT,
  author VARCHAR,
  follower_count INTEGER,
  engagement_metrics JSONB,
  sentiment_score DECIMAL(5,2),
  influence_score DECIMAL(5,2),
  posted_at TIMESTAMP,
  processed_at TIMESTAMP
)

-- Technical analysis data table
technical_analysis (
  id UUID PRIMARY KEY,
  token_id UUID REFERENCES tokens(id),
  timeframe VARCHAR, -- '1h', '4h', '1d', '1w'
  support_levels JSONB,
  resistance_levels JSONB,
  chart_patterns JSONB,
  technical_indicators JSONB,
  signals JSONB,
  confidence_score DECIMAL(5,2),
  created_at TIMESTAMP
)

-- Market intelligence table
market_intelligence (
  id UUID PRIMARY KEY,
  token_id UUID REFERENCES tokens(id),
  price_change_24h DECIMAL(10,4),
  volume_change_24h DECIMAL(10,4),
  market_cap_change_24h DECIMAL(10,4),
  whale_movements JSONB,
  arbitrage_opportunities JSONB,
  trend_analysis JSONB,
  created_at TIMESTAMP
)

-- DeFi protocol data table
defi_protocols (
  id UUID PRIMARY KEY,
  token_id UUID REFERENCES tokens(id),
  protocol_name VARCHAR,
  tvl DECIMAL(20,2),
  apy DECIMAL(8,4),
  risk_score INTEGER,
  yield_opportunities JSONB,
  liquidity_metrics JSONB,
  last_updated TIMESTAMP
)

-- User preferences table
user_preferences (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  risk_tolerance VARCHAR, -- 'conservative', 'moderate', 'aggressive'
  investment_style VARCHAR, -- 'long_term', 'swing_trading', 'day_trading'
  scoring_weights JSONB, -- custom weights for different analysis factors
  notification_settings JSONB,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Regulatory intelligence table
regulatory_intelligence (
  id UUID PRIMARY KEY,
  token_id UUID REFERENCES tokens(id),
  jurisdiction VARCHAR, -- 'US', 'EU', 'APAC', etc.
  compliance_status VARCHAR, -- 'compliant', 'non_compliant', 'unclear', 'pending'
  regulatory_risk_score INTEGER, -- 0-100
  legal_classification VARCHAR, -- 'security', 'utility', 'commodity', 'currency'
  regulatory_news JSONB, -- recent regulatory developments
  compliance_requirements JSONB, -- specific requirements by jurisdiction
  regulatory_deadlines JSONB, -- upcoming compliance deadlines
  last_updated TIMESTAMP
)

-- Cross-chain analysis table
cross_chain_analysis (
  id UUID PRIMARY KEY,
  token_id UUID REFERENCES tokens(id),
  source_chain VARCHAR, -- 'ethereum', 'bsc', 'polygon', etc.
  target_chain VARCHAR,
  bridge_protocol VARCHAR, -- 'multichain', 'hop', 'synapse', etc.
  bridge_security_score INTEGER, -- 0-100
  liquidity_difference DECIMAL(10,4), -- price difference percentage
  arbitrage_opportunity DECIMAL(20,8), -- potential profit
  bridge_fees DECIMAL(20,8),
  bridge_reliability_score INTEGER, -- 0-100 based on historical incidents
  cross_chain_volume DECIMAL(20,2),
  last_incident_date TIMESTAMP,
  created_at TIMESTAMP
)

-- MEV analysis table
mev_analysis (
  id UUID PRIMARY KEY,
  token_id UUID REFERENCES tokens(id),
  mev_activity_score INTEGER, -- 0-100, higher = more MEV activity
  sandwich_attack_frequency INTEGER, -- attacks per day
  front_running_incidents INTEGER, -- incidents per day
  hidden_trading_costs DECIMAL(8,4), -- percentage of trade value
  optimal_trading_windows JSONB, -- time windows with lower MEV
  flashloan_vulnerability_score INTEGER, -- 0-100
  market_maker_concentration DECIMAL(5,2), -- percentage controlled by top MMs
  mev_extraction_rate DECIMAL(10,4), -- MEV extracted per transaction
  protection_strategies JSONB, -- recommended protection methods
  created_at TIMESTAMP
)

-- Behavioral analysis table
behavioral_analysis (
  id UUID PRIMARY KEY,
  token_id UUID REFERENCES tokens(id),
  fear_greed_index INTEGER, -- 0-100, 0=extreme fear, 100=extreme greed
  crowd_sentiment_score INTEGER, -- 0-100
  fomo_indicator DECIMAL(5,2), -- fear of missing out intensity
  fud_indicator DECIMAL(5,2), -- fear, uncertainty, doubt intensity
  herding_behavior_score INTEGER, -- 0-100
  contrarian_opportunity_score INTEGER, -- 0-100
  market_psychology_phase VARCHAR, -- 'accumulation', 'markup', 'distribution', 'markdown'
  cognitive_biases_detected JSONB, -- array of detected biases
  behavioral_patterns JSONB, -- identified crowd behavior patterns
  psychological_support_levels JSONB, -- psychologically significant price levels
  created_at TIMESTAMP
)

-- Future technology analysis table
future_tech_analysis (
  id UUID PRIMARY KEY,
  token_id UUID REFERENCES tokens(id),
  quantum_resistance_score INTEGER, -- 0-100
  cryptographic_standard VARCHAR, -- current cryptographic methods used
  quantum_migration_plan JSONB, -- planned quantum-resistant upgrades
  technology_obsolescence_risk INTEGER, -- 0-100
  emerging_tech_adoption_score INTEGER, -- 0-100
  security_vulnerability_count INTEGER, -- known vulnerabilities
  post_quantum_readiness INTEGER, -- 0-100
  consensus_mechanism_future_proof INTEGER, -- 0-100
  upgrade_capability_score INTEGER, -- ability to implement future upgrades
  technology_roadmap JSONB, -- planned technology improvements
  last_security_audit TIMESTAMP,
  created_at TIMESTAMP
)
```

## Data Models

### Token Analysis Request
```typescript
interface AnalysisRequest {
  tokenSymbol: string;
  userId: string;
  forceRefresh?: boolean;
}
```

### AI Service Response
```typescript
interface AIServiceResponse {
  service: 'sentiment' | 'research' | 'vision' | 'master';
  score: number; // 0-100
  reasoning: string;
  confidence: number; // 0-1
  metadata?: Record<string, any>;
}
```

### Final Analysis Result
```typescript
interface AnalysisResult {
  id: string;
  tokenSymbol: string;
  overallScore: number;
  recommendation: 'Strong Buy' | 'Buy' | 'Hold' | 'Sell' | 'Strong Sell';
  individualScores: {
    sentiment: AIServiceResponse;
    research: AIServiceResponse;
    vision: AIServiceResponse;
  };
  riskAssessment: string;
  confidence: number;
  generatedAt: Date;
}
```

## Error Handling

### AI Service Failures
- Implement circuit breaker pattern for AI service calls
- Fallback to cached results when services are unavailable
- Graceful degradation with partial analysis results
- Retry logic with exponential backoff

### Data Collection Failures
- RSS feed failures: Log and continue with other feeds
- API rate limiting: Implement proper throttling and queuing
- Web scraping failures: Skip problematic sites and continue

### Database Failures
- Connection pooling with automatic reconnection
- Transaction rollback for failed operations
- Data integrity checks and validation

## Testing Strategy

### Unit Testing
- Test individual AI service integrations with mock responses
- Test data collection services with sample data
- Test database operations with test database

### Integration Testing
- End-to-end analysis workflow testing
- AI service integration testing with real APIs (limited)
- Database integration testing

### Performance Testing
- Load testing for concurrent analysis requests
- AI service response time monitoring
- Database query performance optimization

### User Acceptance Testing
- Mobile app usability testing
- Analysis result accuracy validation
- User workflow testing

## Security Considerations

### API Security
- Rate limiting on all endpoints
- Input validation and sanitization
- CORS configuration for mobile app

### Data Protection
- Encrypt sensitive data at rest
- Secure API key storage using environment variables
- User data isolation and access controls

### AI Service Security
- Secure API key management for AI services
- Input sanitization before sending to AI services
- Response validation and filtering

## Performance Optimization

### Caching Strategy
- Redis cache for frequently requested token data
- Analysis result caching with TTL
- AI service response caching for identical inputs

### Database Optimization
- Proper indexing on frequently queried columns
- Connection pooling for database connections
- Query optimization and monitoring

### AI Service Optimization
- Batch processing for multiple token analyses
- Parallel AI service calls where possible
- Smart caching to avoid redundant AI calls

## Deployment and Infrastructure

### Local Development
- Docker Compose for local database and Redis
- Environment-based configuration
- Hot reloading for development

### Production Considerations
- Database backup and recovery procedures
- Monitoring and alerting for AI service health
- Log aggregation and analysis
- Graceful shutdown procedures

## Scalability Considerations

### Horizontal Scaling
- Stateless API design for easy scaling
- Queue-based processing for background tasks
- Database read replicas for improved performance

### AI Service Management
- Multiple AI service providers for redundancy
- Load balancing between AI service calls
- Cost optimization through intelligent service selection