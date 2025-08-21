export interface User {
  id: string; // UUID
  clerk_id: string;
  email?: string;
  created_at: Date;
}

export interface Token {
  id: string; // UUID
  symbol: string;
  name: string;
  coingecko_id?: string;
  website_url?: string;
  whitepaper_url?: string;
  social_links?: Record<string, any>; // JSONB
  last_updated: Date;
}

export interface NewsArticle {
  id: string; // UUID
  title: string;
  content: string;
  source: string;
  published_at: Date;
  url: string;
  content_hash: string;
  sentiment_score?: number; // DECIMAL(5,2)
  sentiment_confidence?: number; // DECIMAL(5,2)
  sentiment_model?: string;
  processed_at?: Date;
}

export interface AnalysisResult {
  id: string; // UUID
  user_id: string; // UUID
  token_id: string; // UUID
  sentiment_score?: number;
  research_score?: number;
  vision_score?: number;
  technical_score?: number;
  market_intelligence_score?: number;
  defi_score?: number;
  portfolio_fit_score?: number;
  final_score?: number;
  recommendation?: string;
  confidence_score?: number; // DECIMAL(5,2)
  detailed_analysis?: Record<string, any>; // JSONB
  created_at: Date;
}

export interface UserPortfolio {
  id: string; // UUID
  user_id: string; // UUID
  token_id: string; // UUID
  quantity: number; // DECIMAL(20,8)
  average_cost: number; // DECIMAL(20,8)
  current_value: number; // DECIMAL(20,8)
  last_updated: Date;
}

export interface PriceAlert {
  id: string; // UUID
  user_id: string; // UUID
  token_id: string; // UUID
  alert_type: 'price_above' | 'price_below' | 'volume_spike' | 'trend_change';
  threshold_value: number; // DECIMAL(20,8)
  is_active: boolean;
  created_at: Date;
}

export interface SocialMediaData {
  id: string; // UUID
  token_id: string; // UUID
  platform: 'twitter' | 'reddit' | 'discord';
  content: string;
  author?: string;
  follower_count?: number;
  engagement_metrics?: Record<string, any>; // JSONB
  sentiment_score?: number; // DECIMAL(5,2)
  influence_score?: number; // DECIMAL(5,2)
  posted_at: Date;
  processed_at?: Date;
}

export interface TechnicalAnalysis {
  id: string; // UUID
  token_id: string; // UUID
  timeframe: '1h' | '4h' | '1d' | '1w';
  support_levels?: Record<string, any>; // JSONB
  resistance_levels?: Record<string, any>; // JSONB
  chart_patterns?: Record<string, any>; // JSONB
  technical_indicators?: Record<string, any>; // JSONB
  signals?: Record<string, any>; // JSONB
  confidence_score?: number; // DECIMAL(5,2)
  created_at: Date;
}

export interface MarketIntelligence {
  id: string; // UUID
  token_id: string; // UUID
  price_change_24h?: number; // DECIMAL(10,4)
  volume_change_24h?: number; // DECIMAL(10,4)
  market_cap_change_24h?: number; // DECIMAL(10,4)
  whale_movements?: Record<string, any>; // JSONB
  arbitrage_opportunities?: Record<string, any>; // JSONB
  trend_analysis?: Record<string, any>; // JSONB
  created_at: Date;
}

export interface DeFiProtocol {
  id: string; // UUID
  token_id: string; // UUID
  protocol_name: string;
  tvl?: number; // DECIMAL(20,2)
  apy?: number; // DECIMAL(8,4)
  risk_score?: number;
  yield_opportunities?: Record<string, any>; // JSONB
  liquidity_metrics?: Record<string, any>; // JSONB
  last_updated: Date;
}

export interface UserPreferences {
  id: string; // UUID
  user_id: string; // UUID
  risk_tolerance?: 'conservative' | 'moderate' | 'aggressive';
  investment_style?: 'long_term' | 'swing_trading' | 'day_trading';
  scoring_weights?: Record<string, any>; // JSONB
  notification_settings?: Record<string, any>; // JSONB
  created_at: Date;
  updated_at: Date;
}

export interface RegulatoryIntelligence {
  id: string; // UUID
  token_id: string; // UUID
  jurisdiction: string;
  compliance_status: 'compliant' | 'non_compliant' | 'unclear' | 'pending';
  regulatory_risk_score: number;
  legal_classification: 'security' | 'utility' | 'commodity' | 'currency';
  regulatory_news?: Record<string, any>; // JSONB
  compliance_requirements?: Record<string, any>; // JSONB
  regulatory_deadlines?: Record<string, any>; // JSONB
  last_updated: Date;
}

export interface CrossChainAnalysis {
  id: string; // UUID
  token_id: string; // UUID
  source_chain: string;
  target_chain: string;
  bridge_protocol: string;
  bridge_security_score: number;
  liquidity_difference?: number; // DECIMAL(10,4)
  arbitrage_opportunity?: number; // DECIMAL(20,8)
  bridge_fees?: number; // DECIMAL(20,8)
  bridge_reliability_score: number;
  cross_chain_volume?: number; // DECIMAL(20,2)
  last_incident_date?: Date;
  created_at: Date;
}

export interface MevAnalysis {
  id: string; // UUID
  token_id: string; // UUID
  mev_activity_score: number;
  sandwich_attack_frequency?: number;
  front_running_incidents?: number;
  hidden_trading_costs?: number; // DECIMAL(8,4)
  optimal_trading_windows?: Record<string, any>; // JSONB
  flashloan_vulnerability_score: number;
  market_maker_concentration?: number; // DECIMAL(5,2)
  mev_extraction_rate?: number; // DECIMAL(10,4)
  protection_strategies?: Record<string, any>; // JSONB
  created_at: Date;
}

export interface BehavioralAnalysis {
  id: string; // UUID
  token_id: string; // UUID
  fear_greed_index: number;
  crowd_sentiment_score: number;
  fomo_indicator?: number; // DECIMAL(5,2)
  fud_indicator?: number; // DECIMAL(5,2)
  herding_behavior_score: number;
  contrarian_opportunity_score: number;
  market_psychology_phase: 'accumulation' | 'markup' | 'distribution' | 'markdown';
  cognitive_biases_detected?: Record<string, any>; // JSONB
  behavioral_patterns?: Record<string, any>; // JSONB
  psychological_support_levels?: Record<string, any>; // JSONB
  created_at: Date;
}

export interface FutureTechAnalysis {
  id: string; // UUID
  token_id: string; // UUID
  quantum_resistance_score: number;
  cryptographic_standard: string;
  quantum_migration_plan?: Record<string, any>; // JSONB
  technology_obsolescence_risk: number;
  emerging_tech_adoption_score: number;
  security_vulnerability_count?: number;
  post_quantum_readiness: number;
  consensus_mechanism_future_proof: number;
  upgrade_capability_score: number;
  technology_roadmap?: Record<string, any>; // JSONB
  last_security_audit?: Date;
  created_at: Date;
}

export interface AIAnalysisRequest {
  tokenSymbol: string;
  userId: string;
  forceRefresh?: boolean;
  dataContext: {
    tokenData: Token;
    newsArticles: NewsArticle[];
    socialMediaData: SocialMediaData[];
    marketData: any; // Replace with actual MarketData interface
    technicalData?: TechnicalAnalysis;
  };
}

export interface AgentResult {
  score: number;
  reasoning: string;
  confidence: number;
  metadata?: Record<string, any>;
}

export interface RiskAssessment {
  regulatory: AgentResult;
  mev: AgentResult;
  futureTech: AgentResult;
}

export interface AgentExecutionLog {
  agentName: string;
  executionTime: number;
  error?: string;
}

export interface AIAnalysisResponse {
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
