import { GiftQuizPayload } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift, CheckCircle2 } from "lucide-react";

interface StepProps {
  data: GiftQuizPayload;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export function Step5Review({ data, onSubmit, isSubmitting }: StepProps) {
  return (
    <Card className="bg-white/5 border-white/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="w-6 h-6 text-christmas-green" />
          Ready to summon gifts?
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4 text-sm text-white/80 bg-white/5 p-4 rounded-xl border border-white/10">
          <div className="grid grid-cols-3 gap-2">
            <span className="text-white/50">Recipient:</span>
            <span className="col-span-2 font-medium text-white">{data.recipientName} ({data.relationship})</span>
            
            <span className="text-white/50">Karma:</span>
            <span className="col-span-2 font-medium text-white">{data.karmaScore > 0 ? "Positive" : "Negative"} ({data.karmaScore})</span>
            
            <span className="text-white/50">Budget:</span>
            <span className="col-span-2 font-medium text-white">{data.budget.replace("_", "-").replace("under", "<").replace("over", ">")}</span>
            
            <span className="text-white/50">Vibe:</span>
            <span className="col-span-2 font-medium text-white capitalize">{data.tonePreference}</span>
          </div>
        </div>

        <div className="text-center space-y-4">
          <p className="text-white/70">
            Our elves are ready to judge {data.recipientName}'s year.
          </p>
          <Button 
            size="lg" 
            className="w-full text-lg py-6 shadow-xl shadow-christmas-gold/20 bg-gradient-to-r from-christmas-red to-red-700 hover:from-red-700 hover:to-red-800 border border-white/10"
            onClick={onSubmit}
            isLoading={isSubmitting}
          >
            <Gift className="w-5 h-5 mr-2" />
            {isSubmitting ? "Consulting the North Pole..." : "Reveal Gift Ideas"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
