"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GiftSuggestion, HistoryItem, GiftQuizPayload } from "@/types";
import { Gift, Save, RefreshCw, ArrowLeft, Sparkles, Frown, Smile } from "lucide-react";
import { motion } from "framer-motion";

export default function ResultsPage() {
  const router = useRouter();
  const [suggestions, setSuggestions] = useState<GiftSuggestion[]>([]);
  const [recipientName, setRecipientName] = useState("");
  const [loading, setLoading] = useState(true);
  const [isRefining, setIsRefining] = useState(false);

  useEffect(() => {
    const storedSuggestions = localStorage.getItem("currentGiftSuggestions");
    const storedRecipient = localStorage.getItem("currentRecipient");

    if (storedSuggestions) {
      setSuggestions(JSON.parse(storedSuggestions));
    } else {
      router.push("/quiz");
    }

    if (storedRecipient) {
      setRecipientName(storedRecipient);
    }

    setLoading(false);
  }, [router]);

  const handleSave = (gift: GiftSuggestion) => {
    const history = JSON.parse(localStorage.getItem("giftHistory") || "[]");
    const newItem: HistoryItem = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      recipientName,
      chosenGift: gift,
    };
    
    localStorage.setItem("giftHistory", JSON.stringify([newItem, ...history]));
    router.push("/history");
  };

  const refineResults = async (modification: "stupider" | "serious" | "retry") => {
    setIsRefining(true);
    try {
      const lastPayloadStr = localStorage.getItem("lastQuizPayload");
      if (!lastPayloadStr) return;

      const payload: GiftQuizPayload = JSON.parse(lastPayloadStr);

      // Modify payload based on refinement
      if (modification === "stupider") {
        payload.tonePreference = "stupid";
        payload.keepKind = true; // Still keep it safe
      } else if (modification === "serious") {
        payload.tonePreference = "heartfelt";
      }
      // "retry" just uses the same payload

      const response = await fetch("/api/gift-suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to fetch suggestions");

      const data = await response.json();
      setSuggestions(data.suggestions);
      localStorage.setItem("currentGiftSuggestions", JSON.stringify(data.suggestions));
    } catch (error) {
      console.error(error);
      alert("Failed to refine suggestions. Try again.");
    } finally {
      setIsRefining(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Gift Ideas for {recipientName}
            </h1>
            <p className="text-white/60">
              Based on their karma this year, here is what we suggest.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button 
              variant="outline" 
              onClick={() => refineResults("stupider")}
              disabled={isRefining}
              className="border-christmas-gold/50 text-christmas-gold hover:bg-christmas-gold/10"
            >
              <Frown className="w-4 h-4 mr-2" />
              Make it Stupider
            </Button>
            <Button 
              variant="outline" 
              onClick={() => refineResults("serious")}
              disabled={isRefining}
              className="border-christmas-red/50 text-christmas-red hover:bg-christmas-red/10"
            >
              <Smile className="w-4 h-4 mr-2" />
              Make it Serious
            </Button>
            <Button 
              variant="outline" 
              onClick={() => refineResults("retry")}
              disabled={isRefining}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefining ? "animate-spin" : ""}`} />
              Try Again
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suggestions.map((gift, index) => (
            <motion.div
              key={`${gift.title}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <Badge variant="gold">{gift.tone}</Badge>
                    <span className="text-xs text-white/50 font-mono">{gift.price_range}</span>
                  </div>
                  <CardTitle className="text-2xl font-black leading-tight">{gift.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <p className="text-white/80 text-sm leading-relaxed">
                    {gift.description}
                  </p>
                  <div className="bg-black/20 p-3 rounded-lg">
                    <p className="text-[10px] text-white/40 italic uppercase tracking-wide">
                      Why: "{gift.reasoning}"
                    </p>
                  </div>
                </CardContent>
                <CardFooter className="pt-4 border-t border-white/10 flex flex-col gap-2">
                  <Button 
                    className="w-full bg-white text-black hover:bg-white/90 font-bold"
                    onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(gift.title + " buy online Nigeria")}`, "_blank")}
                  >
                    Order Directly 🛒
                  </Button>
                  <Button 
                    variant="ghost"
                    className="w-full text-christmas-green hover:text-green-400 hover:bg-green-900/20"
                    onClick={() => handleSave(gift)}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save to History
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
