import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { Marketplace } from "@/components/Marketplace";
import { AIAssistant } from "@/components/AIAssistant";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Marketplace />
      <AIAssistant />
    </div>
  );
};

export default Index;
