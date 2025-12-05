import { GiftQuizPayload } from "@/types";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wallet, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepProps {
  data: GiftQuizPayload;
  updateFields: (fields: Partial<GiftQuizPayload>) => void;
}

export function Step4BudgetTone({ data, updateFields }: StepProps) {
  const budgets = [
    { value: "under_20", label: "Under ₦5k", desc: "Sapa friendly" },
    { value: "20_50", label: "₦5k - ₦20k", desc: "Thoughtful gift" },
    { value: "50_100", label: "₦20k - ₦100k", desc: "Odogwu level" },
    { value: "over_100", label: "₦100k+", desc: "Money miss road" },
  ];

  const tones = [
    { value: "heartfelt", label: "Heartfelt", desc: "Sweet & sentimental" },
    { value: "stupid", label: "Stupid / Funny", desc: "For the lols" },
    { value: "petty", label: "Petty", desc: "Playful revenge" },
    { value: "luxurious", label: "Luxurious", desc: "Fancy vibes" },
    { value: "practical", label: "Practical", desc: "Actually useful" },
  ];

  return (
    <Card className="bg-white/5 border-white/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="w-6 h-6 text-christmas-gold" />
          Budget & Vibe
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Budget Selection */}
        <div className="space-y-3">
          <Label>What's the budget?</Label>
          <div className="grid grid-cols-2 gap-3">
            {budgets.map((b) => (
              <button
                key={b.value}
                onClick={() => updateFields({ budget: b.value as any })}
                className={cn(
                  "flex flex-col items-start p-4 rounded-xl border transition-all text-left",
                  data.budget === b.value
                    ? "bg-christmas-gold/20 border-christmas-gold text-white"
                    : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                )}
              >
                <span className="font-semibold">{b.label}</span>
                <span className="text-xs opacity-70">{b.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tone Selection */}
        <div className="space-y-4">
          <Label className="flex items-center gap-2 text-lg font-bold text-white">
            <Sparkles className="w-5 h-5 text-christmas-gold" />
            What's the vibe?
          </Label>
          <div className="flex flex-wrap gap-2">
            {tones.map((t) => (
              <button
                key={t.value}
                onClick={() => updateFields({ tonePreference: t.value as any })}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                  data.tonePreference === t.value
                    ? "bg-christmas-red border-christmas-red text-white shadow-lg shadow-red-900/20"
                    : "bg-transparent border-white/20 text-white/70 hover:bg-white/10"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-white/50 mt-2">
            Selected vibe: <span className="text-white">{tones.find(t => t.value === data.tonePreference)?.desc}</span>
          </p>
        </div>

        {/* Keep it Kind Checkbox */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/10">
          <input
            type="checkbox"
            id="keepKind"
            checked={data.keepKind}
            onChange={(e) => updateFields({ keepKind: e.target.checked })}
            className="w-5 h-5 rounded border-white/20 bg-white/5 text-christmas-green focus:ring-christmas-green"
          />
          <div className="flex flex-col">
            <Label htmlFor="keepKind" className="mb-0 cursor-pointer">
              Keep it kind (No mean-spirited gifts)
            </Label>
            <span className="text-xs text-white/40">
              Uncheck only if you want truly chaotic evil suggestions.
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
