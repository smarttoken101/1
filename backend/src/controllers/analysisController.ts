import { Request, Response } from 'express';
import { resilientRequestAnalysis } from '../services/ai/crewAIService';
import db from '../config/database';
import { Token, NewsArticle, SocialMediaData, TechnicalAnalysis } from '../../../shared/types';
import { sendProgressUpdate } from '../services/socketService';
import { scheduleAnalysis } from '../jobs/analysisJobs';

export const requestTokenAnalysis = async (req: Request, res: Response) => {
  const { tokenSymbol } = req.params;
  const { userId } = req.auth;

  try {
    const token = await db('tokens').where({ symbol: tokenSymbol }).first();
    if (!token) {
      return res.status(404).json({ error: 'Token not found' });
    }

    const recentAnalysis = await db('analysis_results')
      .where({ token_id: token.id, user_id: userId })
      .where('created_at', '>', new Date(Date.now() - 24 * 60 * 60 * 1000)) // 24 hours
      .orderBy('created_at', 'desc')
      .first();

    if (recentAnalysis && !req.query.forceRefresh) {
      return res.status(200).json(recentAnalysis);
    }

    const newsArticles = await db('news_articles').where({ token_id: token.id }).limit(50);
    const socialMediaData = await db('social_media_data').where({ token_id: token.id }).limit(100);
    const technicalData = await db('technical_analysis').where({ token_id: token.id }).orderBy('created_at', 'desc').first();

    const dataContext = {
      tokenData: token,
      newsArticles,
      socialMediaData,
      technicalData,
      marketData: {}, // Placeholder
    };

    scheduleAnalysis({
      tokenSymbol,
      userId,
      dataContext,
    });

    res.status(202).json({ message: 'Analysis scheduled' });
  } catch (error) {
    console.error('Error requesting token analysis:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
