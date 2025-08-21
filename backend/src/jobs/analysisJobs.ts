import Queue from 'bull';
import { resilientRequestAnalysis } from '../services/ai/crewAIService';
import db from '../config/database';
import { sendProgressUpdate } from '../services/socketService';

const analysisQueue = new Queue('analysis-processing', process.env.REDIS_URL || 'redis://127.0.0.1:6379');

analysisQueue.process(async (job) => {
  const { tokenSymbol, userId, dataContext } = job.data;

  sendProgressUpdate(userId, { status: 'pending', message: 'Starting analysis...' });

  const analysisResult = await resilientRequestAnalysis({
    tokenSymbol,
    userId,
    dataContext,
  });

  sendProgressUpdate(userId, { status: 'complete', message: 'Analysis complete' });

  await db('analysis_results').insert({
    user_id: userId,
    token_id: dataContext.tokenData.id,
    ...analysisResult,
  });
});

export const scheduleAnalysis = (data: any) => {
  analysisQueue.add(data);
};
