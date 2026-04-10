import express from 'express';
import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';
import cors from 'cors';
import fetch from 'node-fetch';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

app.post('/api/determine-apps', async (req, res) => {
  try {
    const { task, availableAppsList } = req.body;
    const model = (genAI as any).getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `The user wants to: "${task}".
      From the following list of available mini-apps, select the up to 4 most relevant app IDs that should be displayed in the hub.

      Available Apps:
      ${availableAppsList}

      Return ONLY a JSON array of string IDs.`;

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    res.json(JSON.parse(result.response.text()));
  } catch (error) {
    console.error("Error in determine-apps:", error);
    res.status(500).json({ error: "Failed to determine apps" });
  }
});

app.post('/api/generate-speech', async (req, res) => {
  try {
    const { text } = req.body;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      })
    });

    const data: any = await response.json();
    const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    res.json({ audio: base64Audio || null });
  } catch (error) {
    console.error("Error in generate-speech:", error);
    res.status(500).json({ error: "Failed to generate speech" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
