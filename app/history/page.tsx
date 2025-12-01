"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HistoryItem } from "@/types";
import { Calendar, Gift, Trash2 } from "lucide-react";
import Link from "next/link";

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const storedHistory = localStorage.getItem("giftHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const clearHistory = () => {
    if (confirm("Are you sure you want to delete your gift history?")) {
      localStorage.removeItem("giftHistory");
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 p-4 md:p-8 max-w-4xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">Gift History</h1>
          {history.length > 0 && (
            <Button variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-900/20" onClick={clearHistory}>
              <Trash2 className="w-4 h-4 mr-2" />
              Clear History
            </Button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="w-8 h-8 text-white/30" />
            </div>
            <h3 className="text-xl font-medium text-white">No gifts here yet</h3>
            <p className="text-white/50">Start a quiz to find the perfect gift.</p>
            <Link href="/quiz">
              <Button className="mt-4">Start Gift Quiz</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <Card key={item.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-lg font-semibold text-white">{item.recipientName}</span>
                      <Badge variant="secondary" className="text-xs font-normal">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(item.date).toLocaleDateString()}
                      </Badge>
                    </div>
                    <h4 className="text-xl font-bold text-christmas-gold">{item.chosenGift.title}</h4>
                    <p className="text-white/70 text-sm">{item.chosenGift.description}</p>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2 min-w-[120px]">
                    <Badge variant="gold">{item.chosenGift.tone}</Badge>
                    <span className="text-xs text-white/50">{item.chosenGift.price_range}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
