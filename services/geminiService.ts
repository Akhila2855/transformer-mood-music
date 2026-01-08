
import { GoogleGenAI, Type } from "@google/genai";
import { MoodResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are an AI assistant that generates mood-adaptive music recommendations and simple mood-improving activities.
Strictly follow these rules:

Song Rules:
- Recommend exactly 3 DIFFERENT songs for every input.
- Songs must come ONLY from this fixed list:
  Sid Sriram (Telugu):
  - Samajavaragamana
  - Inkem Inkem Inkem Kaavaale
  - Vachindamma
  - Ee Raathale
  Taylor Swift:
  - Shake It Off
  - Love Story
  - Blank Space
  - Anti-Hero

Mood-to-song mapping:
- Ratings 1–4 -> calming Sid Sriram songs only
- Rating 5 -> light/neutral Sid Sriram songs
- Ratings 6–10 -> uplifting songs (Sid Sriram or Taylor Swift)

Spotify Rule:
- Generate ONLY Spotify SEARCH URLs using this format: https://open.spotify.com/search/<song name> <artist>

Activity Rules:
- Ratings 1–4 -> calming activities (breathing, journaling, short walk, stretching)
- Rating 5 -> neutral activities (tea break, light stretch)
- Ratings 6–10 -> energizing activities (dance, sing along, creative task, movement)
- Each activity must include a short reason explaining how it improves mood.

Input:
- A numeric mood rating from 1 to 10.
- Mood scale: 1 😭, 2 😞, 3 😔, 4 😐, 5 😶, 6 🙂, 7 😊, 8 😄, 9 😁, 10 🤩.
`;

export async function getMoodRecommendations(rating: number): Promise<MoodResponse> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate recommendations for mood rating: ${rating}`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          mood_rating: { type: Type.NUMBER },
          emoji: { type: Type.STRING },
          songs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                artist: { type: Type.STRING },
                spotify_search_url: { type: Type.STRING }
              },
              required: ["title", "artist", "spotify_search_url"]
            }
          },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                activity: { type: Type.STRING },
                reason: { type: Type.STRING }
              },
              required: ["activity", "reason"]
            }
          }
        },
        required: ["mood_rating", "emoji", "songs", "activities"]
      }
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response from AI");
  }
  return JSON.parse(text) as MoodResponse;
}
