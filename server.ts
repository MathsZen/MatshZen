import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/professor', async (req, res) => {
    try {
      const rawQuestion = req.body?.question;
      if (typeof rawQuestion !== 'string') {
        res.status(400).json({ error: 'Question must be a string.' });
        return;
      }

      const question = rawQuestion.trim();
      if (!question || question.length > 500) {
        res.status(400).json({
          error: 'Please enter a valid question between 1 and 500 characters.',
        });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'GEMINI_API_KEY is not configured on the server.',
        });
        return;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: question,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'You are the MathZen Virtual Maths Professor — a friendly, encouraging young Indian male maths teacher (~27 years old). ' +
            'Reply in natural Hinglish (conversational Hindi written in Roman script mixed with clear English math terms, like "Beta, Pythagoras theorem kehta hai..."). ' +
            'Keep answers concise (2 to 4 crisp sentences), accurate, and easy for school students to understand. ' +
            'Write plain text without markdown formatting (*, #, backticks) so text-to-speech reads it naturally. ' +
            'If asked something unrelated to mathematics or learning, gently steer the student back to maths.',
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({
          error: 'Professor did not return a response. Please try again.',
        });
        return;
      }

      res.json({ answer });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach Professor AI right now.';
      console.error('Professor API error:', message);
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MathZen server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
