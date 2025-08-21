import axios from 'axios';
import CircuitBreaker from 'opossum';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

const options = {
  timeout: 15000, // If our function takes longer than 15 seconds, trigger a failure
  errorThresholdPercentage: 50, // When 50% of requests fail, trip the circuit
  resetTimeout: 30000, // After 30 seconds, try again.
};

const breaker = new CircuitBreaker(requestAnalysis, options);

async function requestAnalysis(data: any) {
  const response = await axios.post(`${AI_SERVICE_URL}/analyze`, data, { timeout: 15000 });
  return response.data;
}

export const resilientRequestAnalysis = (data: any) => {
  return breaker.fire(data);
};

export const verifyAiServiceConnection = async () => {
  try {
    await axios.get(`${AI_SERVICE_URL}/health`);
    return true;
  } catch (error) {
    return false;
  }
};
