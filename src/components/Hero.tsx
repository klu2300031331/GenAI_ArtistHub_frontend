import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-artisan-marketplace.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
          Discover
          <span className="block bg-gradient-primary bg-clip-text text-transparent">
            Authentic Crafts
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed opacity-90">
          Connect with local artisans and discover unique, handcrafted treasures. 
          Every piece tells a story, powered by AI-generated narratives that bring crafts to life.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg shadow-glow">
            Explore Marketplace
          </Button>
          <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg">
            Join as Artisan
          </Button>
        </div>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold mb-2">AI-Powered Stories</h3>
            <p className="text-white/80">Every craft comes with unique AI-generated descriptions and artisan backstories</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold mb-2">Local Artisans</h3>
            <p className="text-white/80">Support local craftspeople and discover the stories behind their creations</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h3 className="text-xl font-semibold mb-2">Personalized Feed</h3>
            <p className="text-white/80">AI recommendations tailored to your preferences and browsing history</p>
          </div>
        </div>
      </div>
    </section>
  );
};