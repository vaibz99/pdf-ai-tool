import Groq from 'groq-sdk';

export function createGroqClient(apiKey) {
  const client = new Groq({ apiKey });

  return {
    async generate({ prompt, maxTokens = 500, temperature = 0.1 }) {
      const completion = await client.chat.completions.create({
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: 'You answer strictly from the provided excerpt. If insufficient, say: Not enough information in the selected excerpt to answer that.' },
          { role: 'user', content: prompt },
        ],
        max_tokens: maxTokens,
        temperature,
      });
      const text = completion.choices?.[0]?.message?.content ?? '';
      return { text };
    }
  };
}


