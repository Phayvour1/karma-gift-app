export type GiftQuizPayload = {
  recipientName: string;
  relationship: string;
  ageRange: string;
  overallVibe?: string;
  goodThings: string;
  badThings: string;
  karmaScore: number; // -5 to +5
  budget: "under_20" | "20_50" | "50_100" | "over_100";
  tonePreference: "heartfelt" | "stupid" | "petty" | "luxurious" | "practical";
  keepKind: boolean;
};

export type GiftSuggestion = {
  title: string;
  description: string;
  tone: "heartfelt" | "stupid" | "petty" | "luxurious" | "practical" | "funny";
  price_range: string;
  effort_level: "low" | "medium" | "high";
  reasoning: string;
};

export type HistoryItem = {
  id: string;
  date: string;
  recipientName: string;
  chosenGift: GiftSuggestion;
};
