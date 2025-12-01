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

    const prompt = `
      You are a playful, slightly chaotic Christmas Gift Advisor.
      
      Recipient: ${payload.recipientName} (${payload.relationship})
      Age: ${payload.ageRange}
      Vibe: ${payload.overallVibe || "Not specified"}
      
      Good things they did: ${payload.goodThings}
      Bad things they did: ${payload.badThings}
      Karma Score (-5 to +5): ${payload.karmaScore}
      
      Budget: ${payload.budget}
      Desired Tone: ${payload.tonePreference}
      Keep it Kind: ${payload.keepKind}
      
      Task: Generate 3-6 gift suggestions based on their "karma" this year.
      
      Guidelines:
      - If Karma is low and Tone is "petty", suggest safe but annoying gifts (e.g. a puzzle with one piece missing, a donation in their name to a cause they dislike but can't publicly hate).
      - If Karma is high and Tone is "heartfelt", suggest meaningful, personal gifts.
      - If Tone is "stupid", suggest funny/gag gifts.
      - ALWAYS respect the "Keep it Kind" flag. If true, never suggest anything actually hurtful or abusive.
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
          title: "Premium Lump of Coal",
          description: "High-grade anthracite for the naughty list VIPs. Burns hot, just like your disappointment.",
          tone: "petty",
          price_range: "$10-15",
          effort_level: "low",
          reasoning: "Karma score indicated a need for reflection. Plus, it's practical!",
        },
        {
          title: "The 'I Tried' Participation Trophy",
          description: "A shiny gold plastic trophy for simply existing another year.",
          tone: "stupid",
          price_range: "$15-20",
          effort_level: "low",
          reasoning: "Perfect for someone who needs a morale boost but hasn't earned a real reward.",
        },
        {
          title: "Handwritten 'Coupon' Book",
          description: "Coupons for 'One Free Hug', 'Dishwashing Duty', and 'Listening to your Rant'.",
          tone: "heartfelt",
          price_range: "$0",
          effort_level: "high",
          reasoning: "Budget-friendly and personal. Shows you care with time, not money.",
        },
      ]
    });
  }
}
