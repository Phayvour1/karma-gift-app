"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { GiftQuizPayload } from "@/types";
import { Step1Recipient } from "./Step1Recipient";
import { Step2GoodDeeds } from "./Step2GoodDeeds";
import { Step3BadDeeds } from "./Step3BadDeeds";
import { Step4BudgetTone } from "./Step4BudgetTone";
import { Step5Review } from "./Step5Review";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const INITIAL_STATE: GiftQuizPayload = {
  recipientName: "",
  relationship: "friend",
  ageRange: "26-35",
  overallVibe: "",
  goodThings: "",
  badThings: "",
  karmaScore: 0,
  budget: "20_50",
  tonePreference: "heartfelt",
  keepKind: true,
};

export function QuizWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<GiftQuizPayload>(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 5;

  const updateFields = (fields: Partial<GiftQuizPayload>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/gift-suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to fetch suggestions");

      const data = await response.json();
      // Store results in localStorage or state management to pass to results page
      // For now, we'll assume the API returns the suggestions and we navigate to results
      // In a real app, we might store this in a context or URL params, 
      // but for this MVP let's store in localStorage before navigating
      localStorage.setItem("currentGiftSuggestions", JSON.stringify(data.suggestions));
      localStorage.setItem("currentRecipient", formData.recipientName);
      localStorage.setItem("lastQuizPayload", JSON.stringify(formData));
      
      router.push("/results");
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-white/60 mb-2">
          <span>Step {step} of {totalSteps}</span>
          <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-christmas-gold"
            initial={{ width: 0 }}
            animate={{ width: `${(step / totalSteps) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {step === 1 && (
              <Step1Recipient data={formData} updateFields={updateFields} />
            )}
            {step === 2 && (
              <Step2GoodDeeds data={formData} updateFields={updateFields} />
            )}
            {step === 3 && (
              <Step3BadDeeds data={formData} updateFields={updateFields} />
            )}
            {step === 4 && (
              <Step4BudgetTone data={formData} updateFields={updateFields} />
            )}
            {step === 5 && (
              <Step5Review
                data={formData}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
        <Button
          variant="ghost"
          onClick={prevStep}
          disabled={step === 1 || isSubmitting}
          className={step === 1 ? "invisible" : ""}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {step < totalSteps ? (
          <Button onClick={nextStep} disabled={!canProceed(step, formData)}>
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function canProceed(step: number, data: GiftQuizPayload): boolean {
  switch (step) {
    case 1:
      return !!data.recipientName;
    case 2:
      return !!data.goodThings; // Require at least one good thing?
    case 3:
      return !!data.badThings; // Require at least one bad thing?
    case 4:
      return true; // Defaults are set
    default:
      return true;
  }
}
