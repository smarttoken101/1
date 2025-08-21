import axios from 'axios';

const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/';

const sentimentModels = {
  finbert: 'ProsusAI/finbert',
  cryptobert: 'ElKulako/cryptobert',
};

export const analyzeSentiment = async (text: string, model: keyof typeof sentimentModels = 'finbert') => {
  try {
    const response = await axios.post(
      `${HUGGINGFACE_API_URL}${sentimentModels[model]}`,
      { inputs: text },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error(`Error analyzing sentiment with model ${model}:`, error);
    return null;
  }
};
