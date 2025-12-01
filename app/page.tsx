import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Sparkles, Heart, Skull, Gift } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background via-background to-christmas-green/10">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 space-y-16">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-christmas-gold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>The AI Christmas Confessional</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
            They’ve done a lot this year.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-christmas-red to-christmas-gold">
              Let’s match their energy.
            </span>
          </h1>
          
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Tell me what they did for you (and to you). I’ll suggest the perfect
            Christmas gift – from heartfelt to hilariously stupid.
          </p>

          <div className="pt-4">
            <Link href="/quiz">
              <Button size="lg" className="text-lg px-8 py-6 h-auto shadow-christmas-red/20 shadow-2xl hover:scale-105 transition-transform">
                Start Gift Quiz
              </Button>
            </Link>
          </div>
        </section>

        {/* Features / How it works */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full px-4">
          <FeatureCard
            icon={<Heart className="w-8 h-8 text-christmas-red" />}
            title="Tell us what they did"
            description="The good, the bad, and the ugly. We want the full tea on your relationship this year."
          />
          <FeatureCard
            icon={<Sparkles className="w-8 h-8 text-christmas-gold" />}
            title="We read their karma"
            description="Our AI analyzes the vibes to determine if they deserve luxury or a lump of coal."
          />
          <FeatureCard
            icon={<Gift className="w-8 h-8 text-christmas-green" />}
            title="Get perfect ideas"
            description="Receive 3-6 tailored suggestions ranging from 'aww, sweet' to 'petty but playful'."
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
      <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
        <div className="p-3 rounded-2xl bg-white/5">{icon}</div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="text-white/60 leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
