import { GiftQuizPayload } from "@/types";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skull } from "lucide-react";

interface StepProps {
  data: GiftQuizPayload;
  updateFields: (fields: Partial<GiftQuizPayload>) => void;
}

export function Step3BadDeeds({ data, updateFields }: StepProps) {
  return (
    <Card className="bg-white/5 border-white/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Skull className="w-6 h-6 text-white/70" />
          Now, be honest...
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-2">
          <Label htmlFor="badThings">
            What did they do to you? (It's a safe space)
          </Label>
          <p className="text-xs text-white/50 mb-2">
            e.g. "Forgot my birthday," "Chewed with their mouth open," "Stole my fries."
          </p>
          <Textarea
            id="badThings"
            placeholder="I'm still mad about..."
            value={data.badThings}
            onChange={(e) => updateFields({ badThings: e.target.value })}
            className="min-h-[150px]"
            autoFocus
          />
        </div>

        <div className="space-y-6 pt-6 border-t border-white/10">
          <Label className="text-lg font-bold text-white">Overall Karma Score</Label>
          <div className="px-2 py-4 bg-white/5 rounded-xl border border-white/10">
            <Slider
              min={-5}
              max={5}
              step={1}
              value={data.karmaScore}
              onChange={(e) => updateFields({ karmaScore: parseInt(e.target.value) })}
              label="Karma Meter"
              valueLabel={getKarmaLabel(data.karmaScore)}
              className="py-4"
            />
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-christmas-gold uppercase tracking-wider drop-shadow-md">
              {getKarmaLabel(data.karmaScore)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function getKarmaLabel(score: number): string {
  if (score === -5) return "😈 Pure Evil";
  if (score < -2) return "😤 Pretty Annoying";
  if (score < 0) return "😒 Mildly Irritating";
  if (score === 0) return "😐 Neutral / Meh";
  if (score < 3) return "🙂 Decent Human";
  if (score < 5) return "🥰 Sweetheart";
  return "😇 Angel on Earth";
}
