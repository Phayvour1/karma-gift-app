import { GiftQuizPayload } from "@/types";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";

interface StepProps {
  data: GiftQuizPayload;
  updateFields: (fields: Partial<GiftQuizPayload>) => void;
}

export function Step2GoodDeeds({ data, updateFields }: StepProps) {
  return (
    <Card className="bg-white/5 border-white/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="w-6 h-6 text-christmas-red fill-christmas-red" />
          How did they show up for you?
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="goodThings">
            List the nice things they did this year. Be specific!
          </Label>
          <p className="text-xs text-white/50 mb-2">
            e.g. "Helped me move apartments," "Listened to me rant about my ex," "Bought me tacos when I was sad."
          </p>
          <Textarea
            id="goodThings"
            placeholder="They were an absolute angel when..."
            value={data.goodThings}
            onChange={(e) => updateFields({ goodThings: e.target.value })}
            className="min-h-[200px]"
            autoFocus
          />
        </div>
      </CardContent>
    </Card>
  );
}
