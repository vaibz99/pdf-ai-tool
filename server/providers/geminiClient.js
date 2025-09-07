import { GoogleGenerativeAI } from '@google/generative-ai';

export function createGeminiClient(apiKey) {
  const genAI = new GoogleGenerativeAI(apiKey);
  // Default model: fast and cost-effective for Q&A over short excerpts
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  return {
    async generate({ prompt, maxTokens = 500, temperature = 0.1 }) {
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          maxOutputTokens: maxTokens,
          temperature,
        },
      });

      const text = typeof result?.response?.text === 'function' ? result.response.text() : '';
      return { text };
    }
  };
}


