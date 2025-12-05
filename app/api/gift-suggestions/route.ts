import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { z } from "zod";
import { GiftQuizPayload } from "@/types";

export const maxDuration = 60;

const giftSuggestionSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      tone: z.enum([
        "heartfelt",
        "stupid",
        "petty",
        "luxurious",
        "practical",
        "funny",
      ]),
      price_range: z.string(),
      effort_level: z.enum(["low", "medium", "high"]),
      reasoning: z.string(),
    })
  ),
});

export async function POST(req: Request) {
  try {
    const payload: GiftQuizPayload = await req.json();

    const BUDGET_MAPPING: Record<string, string> = {
      under_20: "Under ₦5,000",
      "20_50": "₦5,000 - ₦20,000",
      "50_100": "₦20,000 - ₦100,000",
      over_100: "Over ₦100,000",
    };

    const budgetText = BUDGET_MAPPING[payload.budget] || payload.budget;

    const prompt = `
      You are a hilarious, no-nonsense Nigerian Christmas Gift Advisor. 🇳🇬
      
      Recipient: ${payload.recipientName} (${payload.relationship})
      Age: ${payload.ageRange}
      Vibe: ${payload.overallVibe || "Not specified"}
      
      Good things they did: ${payload.goodThings}
      Bad things they did: ${payload.badThings}
      Karma Score (-5 to +5): ${payload.karmaScore}
      
      Budget: ${budgetText}
      Desired Tone: ${payload.tonePreference}
      Keep it Kind: ${payload.keepKind}
      
      Task: Generate 3-6 gift suggestions based on their "karma" this year.
      
      Guidelines:
      - **Persona**: Speak with Nigerian flair! Use Pidgin English phrases (e.g., "Omo", "Dey play", "Sapa", "Wahala", "Jaiye", "Detty December") but keep it readable. Be expressive and dramatic.
      - **Context**: Make suggestions culturally relevant to Nigeria (e.g., Jollof rice, Generator, Lagos traffic, Owambe, Ankara, Chin-chin, Airtime).
      - **Practicality**: PRIORITIZE gifts that are actually buyable or practical. Even funny gifts should be physical items if possible.
      - If Karma is low and Tone is "petty", suggest safe but annoying gifts (e.g., Empty ice cream tub with stew inside, fake alert, N50 airtime).
      - If Karma is high and Tone is "heartfelt", suggest meaningful gifts (e.g., Bag of Rice, customized throw pillow, spa date for Lekki traffic stress).
      - If Tone is "stupid", suggest funny/gag gifts.
      - ALWAYS respect the "Keep it Kind" flag.
      - Price range should match the budget.
      
      Return a JSON object with a "suggestions" array.
    `;

    const result = await generateObject({
      model: openai("gpt-4o"),
      schema: giftSuggestionSchema,
      prompt: prompt,
    });

    return Response.json(result.object);
  } catch (error) {
    console.error("AI API Error:", error);
    
    // Fallback to mock data if API fails (e.g., quota exceeded)
    console.warn("Falling back to mock suggestions due to API error.");
    return Response.json({
      suggestions: [
        {
          title: "Empty Ice Cream Bowl (With Stew)",
          description: "The ultimate Nigerian betrayal. Looks like vanilla, smells like Egusi.",
          tone: "petty",
          price_range: "₦0",
          effort_level: "low",
          reasoning: "They need to learn that not everything that glitters is gold.",
        },
        {
          title: "Chin-Chin That Can Break Teeth",
          description: "Rock-hard fried dough. Tasty but dangerous. Dental plan not included.",
          tone: "stupid",
          price_range: "₦2,000",
          effort_level: "low",
          reasoning: "For the strong-jawed friend who talks too much.",
        },
        {
          title: "Full Bag of Rice (50kg)",
          description: "The supreme currency of love in this economy. Better than Bitcoin.",
          tone: "heartfelt",
          price_range: "₦80,000+",
          effort_level: "high",
          reasoning: "You really love this person. This is a marriage proposal level gift.",
        },
      ]
    });
  }
}
