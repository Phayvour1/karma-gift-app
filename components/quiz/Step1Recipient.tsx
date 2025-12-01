import { GiftQuizPayload } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StepProps {
  data: GiftQuizPayload;
  updateFields: (fields: Partial<GiftQuizPayload>) => void;
}

export function Step1Recipient({ data, updateFields }: StepProps) {
  return (
    <Card className="bg-white/5 border-white/10">
      <CardHeader>
        <CardTitle>Who are we gifting?</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Recipient Name</Label>
          <Input
            id="name"
            placeholder="e.g. Aunt Carol, My Boss, Bestie"
            value={data.recipientName}
            onChange={(e) => updateFields({ recipientName: e.target.value })}
            autoFocus
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="relationship">Relationship</Label>
            <select
              id="relationship"
              className="flex h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-christmas-gold"
              value={data.relationship}
              onChange={(e) => updateFields({ relationship: e.target.value })}
            >
              <option value="friend">Friend</option>
              <option value="partner">Partner</option>
              <option value="sibling">Sibling</option>
              <option value="parent">Parent</option>
              <option value="coworker">Coworker</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age Range</Label>
            <select
              id="age"
              className="flex h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-christmas-gold"
              value={data.ageRange}
              onChange={(e) => updateFields({ ageRange: e.target.value })}
            >
              <option value="under_18">Under 18</option>
              <option value="18_25">18 - 25</option>
              <option value="26_35">26 - 35</option>
              <option value="36_50">36 - 50</option>
              <option value="50_plus">50+</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="vibe">Overall Vibe (Optional)</Label>
          <Textarea
            id="vibe"
            placeholder="Describe them in a sentence or two. e.g. 'Chaotic good energy, loves cats and coffee.'"
            value={data.overallVibe}
            onChange={(e) => updateFields({ overallVibe: e.target.value })}
            className="min-h-[80px]"
          />
        </div>
      </CardContent>
    </Card>
  );
}
