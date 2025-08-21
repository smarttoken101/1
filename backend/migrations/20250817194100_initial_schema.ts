import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('clerk_id').unique().notNullable();
    table.string('email');
    table.timestamps(true, true);
    table.index('clerk_id');
  });

  await knex.schema.createTable('tokens', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('symbol').notNullable().index();
    table.string('name').notNullable();
    table.string('website_url');
    table.string('whitepaper_url');
    table.jsonb('social_links');
    table.timestamp('last_updated').notNullable();
  });

  await knex.schema.createTable('news_articles', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('title').notNullable();
    table.text('content').notNullable();
    table.string('source').notNullable();
    table.timestamp('published_at').notNullable();
    table.string('url').unique().notNullable();
    table.string('content_hash').notNullable();
    table.decimal('sentiment_score', 5, 2);
    table.index('published_at');
    table.decimal('sentiment_confidence', 5, 2);
    table.string('sentiment_model');
    table.timestamp('processed_at');
  });

  await knex.schema.createTable('analysis_results', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE').index();
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.integer('sentiment_score');
    table.integer('research_score');
    table.integer('vision_score');
    table.integer('technical_score');
    table.integer('market_intelligence_score');
    table.integer('defi_score');
    table.integer('portfolio_fit_score');
    table.integer('final_score');
    table.string('recommendation');
    table.decimal('confidence_score', 5, 2);
    table.jsonb('detailed_analysis');
    table.timestamps(true, true);
  });

  await knex.schema.createTable('user_portfolios', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE').index();
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.decimal('quantity', 20, 8);
    table.decimal('average_cost', 20, 8);
    table.decimal('current_value', 20, 8);
    table.timestamp('last_updated').notNullable();
  });

  await knex.schema.createTable('price_alerts', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE').index();
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.string('alert_type').notNullable();
    table.decimal('threshold_value', 20, 8);
    table.boolean('is_active').defaultTo(true);
    table.timestamps(true, true);
  });

  await knex.schema.createTable('social_media_data', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.string('platform').notNullable();
    table.text('content');
    table.index('posted_at');
    table.string('author');
    table.integer('follower_count');
    table.jsonb('engagement_metrics');
    table.decimal('sentiment_score', 5, 2);
    table.decimal('influence_score', 5, 2);
    table.timestamp('posted_at');
    table.timestamp('processed_at');
  });

  await knex.schema.createTable('technical_analysis', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.string('timeframe').notNullable();
    table.jsonb('support_levels');
    table.jsonb('resistance_levels');
    table.jsonb('chart_patterns');
    table.jsonb('technical_indicators');
    table.jsonb('signals');
    table.decimal('confidence_score', 5, 2);
    table.timestamps(true, true);
  });

  await knex.schema.createTable('market_intelligence', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.decimal('price_change_24h', 10, 4);
    table.decimal('volume_change_24h', 10, 4);
    table.decimal('market_cap_change_24h', 10, 4);
    table.jsonb('whale_movements');
    table.jsonb('arbitrage_opportunities');
    table.jsonb('trend_analysis');
    table.timestamps(true, true);
  });

  await knex.schema.createTable('defi_protocols', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.string('protocol_name');
    table.decimal('tvl', 20, 2);
    table.decimal('apy', 8, 4);
    table.integer('risk_score');
    table.jsonb('yield_opportunities');
    table.jsonb('liquidity_metrics');
    table.timestamp('last_updated');
  });

  await knex.schema.createTable('user_preferences', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE').index();
    table.string('risk_tolerance');
    table.string('investment_style');
    table.jsonb('scoring_weights');
    table.jsonb('notification_settings');
    table.timestamps(true, true);
  });

  await knex.schema.createTable('regulatory_intelligence', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.string('jurisdiction');
    table.string('compliance_status');
    table.integer('regulatory_risk_score');
    table.string('legal_classification');
    table.jsonb('regulatory_news');
    table.jsonb('compliance_requirements');
    table.jsonb('regulatory_deadlines');
    table.timestamp('last_updated');
  });

  await knex.schema.createTable('cross_chain_analysis', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.string('source_chain');
    table.string('target_chain');
    table.string('bridge_protocol');
    table.integer('bridge_security_score');
    table.decimal('liquidity_difference', 10, 4);
    table.decimal('arbitrage_opportunity', 20, 8);
    table.decimal('bridge_fees', 20, 8);
    table.integer('bridge_reliability_score');
    table.decimal('cross_chain_volume', 20, 2);
    table.timestamp('last_incident_date');
    table.timestamps(true, true);
  });

  await knex.schema.createTable('mev_analysis', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.integer('mev_activity_score');
    table.integer('sandwich_attack_frequency');
    table.integer('front_running_incidents');
    table.decimal('hidden_trading_costs', 8, 4);
    table.jsonb('optimal_trading_windows');
    table.integer('flashloan_vulnerability_score');
    table.decimal('market_maker_concentration', 5, 2);
    table.decimal('mev_extraction_rate', 10, 4);
    table.jsonb('protection_strategies');
    table.timestamps(true, true);
  });

  await knex.schema.createTable('behavioral_analysis', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.integer('fear_greed_index');
    table.integer('crowd_sentiment_score');
    table.decimal('fomo_indicator', 5, 2);
    table.decimal('fud_indicator', 5, 2);
    table.integer('herding_behavior_score');
    table.integer('contrarian_opportunity_score');
    table.string('market_psychology_phase');
    table.jsonb('cognitive_biases_detected');
    table.jsonb('behavioral_patterns');
    table.jsonb('psychological_support_levels');
    table.timestamps(true, true);
  });

  await knex.schema.createTable('future_tech_analysis', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('token_id').references('id').inTable('tokens').onDelete('CASCADE').index();
    table.integer('quantum_resistance_score');
    table.string('cryptographic_standard');
    table.jsonb('quantum_migration_plan');
    table.integer('technology_obsolescence_risk');
    table.integer('emerging_tech_adoption_score');
    table.integer('security_vulnerability_count');
    table.integer('post_quantum_readiness');
    table.integer('consensus_mechanism_future_proof');
    table.integer('upgrade_capability_score');
    table.jsonb('technology_roadmap');
    table.timestamp('last_security_audit');
    table.timestamps(true, true);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('future_tech_analysis');
  await knex.schema.dropTableIfExists('behavioral_analysis');
  await knex.schema.dropTableIfExists('mev_analysis');
  await knex.schema.dropTableIfExists('cross_chain_analysis');
  await knex.schema.dropTableIfExists('regulatory_intelligence');
  await knex.schema.dropTableIfExists('user_preferences');
  await knex.schema.dropTableIfExists('defi_protocols');
  await knex.schema.dropTableIfExists('market_intelligence');
  await knex.schema.dropTableIfExists('technical_analysis');
  await knex.schema.dropTableIfExists('social_media_data');
  await knex.schema.dropTableIfExists('price_alerts');
  await knex.schema.dropTableIfExists('user_portfolios');
  await knex.schema.dropTableIfExists('analysis_results');
  await knex.schema.dropTableIfExists('news_articles');
  await knex.schema.dropTableIfExists('tokens');
  await knex.schema.dropTableIfExists('users');
}
