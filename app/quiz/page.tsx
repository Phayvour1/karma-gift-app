import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuizWizard } from "@/components/quiz/QuizWizard";

export default function QuizPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-2xl mb-8 text-center space-y-2">
          <h1 className="text-3xl font-bold text-white">Gift Karma Quiz</h1>
          <p className="text-white/60">Let's find the perfect gift based on their behavior.</p>
        </div>
        
        <QuizWizard />
      </main>

      <Footer />
    </div>
  );
}
