import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(req: Request) {
  try {
    const { destination, budget, days, rainyDay } = await req.json();

    const prompt = `
You are an expert AI travel planner.

Return ONLY valid JSON.
Do NOT return markdown.
Do NOT return explanations.
Do NOT wrap JSON inside \`\`\`.

Generate a travel plan for:

Destination: ${destination}
Budget: ${budget}
Duration: ${days} days
Rainy Day Backup: ${rainyDay ? "Yes" : "No"}

IMPORTANT:

Generate EXACTLY ${days} itinerary objects.

If the duration is 3 days then the itinerary array MUST contain:

Day 1
Day 2
Day 3

If the duration is 5 days then the itinerary array MUST contain:

Day 1
Day 2
Day 3
Day 4
Day 5

Do NOT generate fewer days.
Do NOT generate extra days.

Return this JSON structure:

{
  "summary": {
    "destination": "",
    "duration": "",
    "budget": "",
    "bestSeason": "",
    "estimatedCost": ""
  },
  "itinerary": [
    {
      "day": 1,
      "morning": "",
      "afternoon": "",
      "evening": "",
      "restaurant": "",
      "googleMaps": "",
      "rainyBackup": ""
    }
  ],
  "cultureGuide": {
    "etiquette": [],
    "tipping": "",
    "emergency": "",
    "transport": "",
    "phrases": []
  },
  "packingChecklist": {
    "clothing": [],
    "electronics": [],
    "medicines": [],
    "documents": [],
    "money": [],
    "optional": []
  }
}
`;

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = response.choices[0].message.content ?? "";

console.log("========== RAW GROQ RESPONSE ==========");
console.log(content);
console.log("=======================================");

let trip;

try {
  trip = JSON.parse(content);
} catch (e) {
  console.error("JSON Parse Error:", e);
  console.error("Invalid JSON returned by AI:");
  console.error(content);

  return NextResponse.json(
    {
      error: "AI returned invalid JSON.",
      raw: content,
    },
    { status: 500 }
  );
}

return NextResponse.json(trip);
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        error: error.message,
      },
      { status: 500 }
    );
  }
}