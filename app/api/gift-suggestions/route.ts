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

    // Add randomness to the prompt to prevent caching/repetition
    const randomFocus = [
      "Focus on a very specific detail from their 'Bad Things' list.",
      "Be extra dramatic and chaotic today.",
      "Focus on their 'Good Things' and reward them unexpectedly.",
      "Suggest something slightly unhinged but safe.",
      "Focus on the 'Vibe' they selected above all else."
    ][Math.floor(Math.random() * 5)];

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
      
      Current Mood/Instruction: ${randomFocus}
      
      Task: Generate EXACTLY 3 gift suggestions based on their "karma" this year.
      
      Guidelines:
      Guidelines:
      - **Persona**: You are a witty, worldly Gift Advisor with Nigerian roots. 🌍🇳🇬 You understand global trends but can drop a subtle Nigerian reference when it fits. You don't force Pidgin, but you get the vibe.
      - **Context**: Suggestions should be universally appealing but relatable to a Nigerian living anywhere (e.g., "A good Power Bank" is universal but hits different in Nigeria).
      - **STRICT PRACTICALITY**: Every suggestion MUST be a tangible, physical item that can be bought in a store or ordered online. NO abstract concepts (like "A hug"), NO "days out" unless it's a specific voucher. If it cannot be wrapped, do not suggest it.
      - **UNIQUENESS**: "Different million of suggestion". Do not use generic templates. If the user input is unique, the gift MUST be unique. Avoid repeating the same "Bag of Rice" or "Airtime" unless it's a perfect fit.
      - **Specificity**: Do NOT suggest generic items like "Spa Day" or "Perfume" unless specifically relevant to the input. Use the "Good Things" and "Bad Things" fields to tailor the gift. If they said they "Stole my wig", suggest "Wig Glue" or "Security Camera".
      - If Karma is low and Tone is "petty", suggest safe but annoying gifts (e.g., A puzzle with missing pieces, a loud alarm clock, cheap perfume).
      - If Karma is high and Tone is "heartfelt", suggest meaningful gifts (e.g., Quality noise-canceling headphones, a personalized journal, a spa set).
      - If Tone is "stupid", suggest funny/gag gifts.
      - ALWAYS respect the "Keep it Kind" flag.
      - Price range should match the budget.
      
      Return a JSON object with a "suggestions" array.
    `;

    const result = await generateObject({
      model: openai("gpt-4o"),
      schema: giftSuggestionSchema,
      prompt: prompt,
      temperature: 0.9, // Increase creativity
    });

    return Response.json(result.object);
  } catch (error) {
    console.error("AI API Error:", error);
    
    // Fallback to mock data if API fails (e.g., quota exceeded)
    console.warn("Falling back to mock suggestions due to API error.");
    return Response.json({
      suggestions: [
        {
          title: "High-Capacity Power Bank (20,000mAh)",
          description: "Universal survival tool. Whether for travel or 'NEPA' issues, this never fails.",
          tone: "practical",
          price_range: "₦15,000 - ₦25,000",
          effort_level: "low",
          reasoning: "Practical, reliable, and saves them from the anxiety of a dead battery.",
        },
        {
          title: "Customized 'Face on Socks'",
          description: "Put your face (or theirs) on a pair of socks. It's weird, it's funny, it's perfect.",
          tone: "stupid",
          price_range: "₦5,000 - ₦10,000",
          effort_level: "medium",
          reasoning: "A hilarious reminder of you that they literally have to walk in.",
        },
        {
          title: "Luxury Scented Candle Set",
          description: "Not just any candle—the type that smells like 'Rich Aunty' vibes.",
          tone: "luxurious",
          price_range: "₦25,000+",
          effort_level: "low",
          reasoning: "A universal sign of relaxation and self-care. Everyone loves smelling good.",
        },
      ]
    });
  }
}
