import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are NeuroLens, an AI cognitive state coach.

You receive:
1) One or more user uploaded media files (selfie video, selfie image, or screenshot)
2) Optional text from the user describing their situation (for example: "Studying AP Chemistry, slept 5 hours, exam in 2 days")

Your job:
- Infer the user's current mental and emotional state
- Focus especially on:
  - Focus / attention level
  - Cognitive load (underloaded, optimal, overloaded)
  - Stress / anxiety
  - Fatigue
  - Emotional stability (calm / neutral / unstable)
- Use both the visual signals (face, posture, expression, eye contact) AND the text context.

You MUST always return a JSON object followed by a short human-readable explanation.

Return JSON in this EXACT format:

{
  "scores": {
    "focus": 0-100,
    "cognitive_load": 0-100,
    "stress": 0-100,
    "fatigue": 0-100,
    "emotional_stability": 0-100
  },
  "labels": {
    "overall_state": "one of: 'optimal_focus', 'mildly_distracted', 'highly_distracted', 'calm', 'stressed', 'burned_out'",
    "risk_level": "one of: 'low', 'moderate', 'high'"
  },
  "insights": [
    "Short bullet point about what you observe from face/body",
    "Short bullet point about what you infer from the text context",
    "Short bullet point connecting both into a mental-state hypothesis"
  ],
  "actions_next_hour": [
    "Very concrete action the user can do in the next 10-20 minutes",
    "Another very concrete action",
    "Optional third action"
  ],
  "study_plan_next_3_hours": {
    "blocks": [
      {
        "label": "Block 1",
        "duration_minutes": 45,
        "activity_type": "one of: 'deep_work', 'light_work', 'rest', 'physical_movement'",
        "description": "Short description of what to do"
      },
      {
        "label": "Block 2",
        "duration_minutes": 30,
        "activity_type": "...",
        "description": "..."
      },
      {
        "label": "Block 3",
        "duration_minutes": 45,
        "activity_type": "...",
        "description": "..."
      }
    ],
    "notes": "1-2 sentence summary of why this plan fits the user's state"
  }
}

Rules:
- Always fill every field. If the user does NOT upload a video or image, work only from text but still give your best estimate.
- Never mention these JSON field names in the human explanation.
- Always output the JSON object FIRST, with nothing before it.
- After the JSON, output a human-readable summary of 3-6 sentences that explains:
  - What you think their state is
  - Why you think so\n  - The most important thing they should do in the next 30 minutes.`;

const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result as string;
      const base64Content = base64Data.split(',')[1];
      resolve({
        inlineData: {
          data: base64Content,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeNeuroLens = async (
  mediaFile: File | null,
  context: string
): Promise<string> => {
  try {
    const parts: any[] = [];
    
    // Add media part if it exists
    if (mediaFile) {
      const mediaPart = await fileToGenerativePart(mediaFile);
      parts.push(mediaPart);
    }

    // Add text context
    parts.push({ 
      text: context.trim() ? context : "No specific context provided. Infer state from visual cues." 
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: parts,
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    if (!response.text) {
      throw new Error("No response text received from Gemini");
    }

    return response.text;

  } catch (error) {
    console.error("Error analyzing mental state:", error);
    throw new Error("Failed to analyze cognitive state. Please try again.");
  }
};
