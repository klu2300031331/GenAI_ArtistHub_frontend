import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Wand2, Languages, Share2, RefreshCw } from "lucide-react";
import { useState } from "react";

export const AIAssistant = () => {
  const [activeTab, setActiveTab] = useState("story");
  const [productName, setProductName] = useState("Handcrafted Ceramic Vase");
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (type: string) => {
    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    let content = "";
    switch (type) {
      case "story":
        content = `Born from the ancient clay of river valleys, this vase carries within it the whispers of countless seasons. The artisan's hands, guided by generations of wisdom, shaped each curve with intentional grace. As the potter's wheel turned, time seemed to slow, allowing the natural beauty of the earth to emerge through skillful touch. The warm glaze reflects the golden hour light, creating an ever-changing dance of shadows and warmth that transforms any space into a sanctuary of handcrafted beauty.`;
        break;
      case "description":
        content = `Elegant handcrafted ceramic vase featuring a unique organic form and warm earth-tone glaze. This one-of-a-kind piece showcases traditional pottery techniques passed down through generations. The subtle variations in texture and color make each viewing a new discovery. Perfect for displaying fresh flowers or standing alone as a sculptural statement piece.`;
        break;
      case "marketing":
        content = `✨ Discover the story behind every curve ✨\n\nThis isn't just a vase—it's a piece of history shaped by skilled hands and fired with passion. Each unique glaze pattern tells a tale of ancient craftsmanship meeting modern artistry.\n\n🌱 Sustainably crafted\n🎨 One-of-a-kind design\n💝 Perfect for gifting\n\n#HandmadeCeramics #ArtisanCrafted #UniqueHomeDecor #SustainableArt`;
        break;
    }
    
    setGeneratedContent(content);
    setIsGenerating(false);
  };

  const tabs = [
    { id: "story", label: "AI Story", icon: Sparkles },
    { id: "description", label: "Product Description", icon: Wand2 },
    { id: "marketing", label: "Social Media", icon: Share2 }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">AI Storytelling Assistant</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your crafts into compelling narratives with AI-powered content generation
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="shadow-craft border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span>Content Generator</span>
              </CardTitle>
              
              {/* Tabs */}
              <div className="flex flex-wrap gap-2 mt-4">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <Button
                      key={tab.id}
                      variant={activeTab === tab.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setActiveTab(tab.id)}
                      className="flex items-center space-x-2"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </Button>
                  );
                })}
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Product Input */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Product Name
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter your product name..."
                />
              </div>

              {/* Generate Button */}
              <div className="flex items-center space-x-4">
                <Button 
                  onClick={() => handleGenerate(activeTab)}
                  disabled={isGenerating || !productName.trim()}
                  className="bg-primary hover:bg-primary/90"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4 mr-2" />
                      Generate {activeTab === "story" ? "Story" : activeTab === "description" ? "Description" : "Post"}
                    </>
                  )}
                </Button>
                
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="flex items-center space-x-1">
                    <Languages className="h-3 w-3" />
                    <span>Multi-language</span>
                  </Badge>
                  <Badge variant="outline">
                    AI-Powered
                  </Badge>
                </div>
              </div>

              {/* Generated Content */}
              {generatedContent && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-foreground">Generated Content</h3>
                    <Button variant="outline" size="sm">
                      Copy to Clipboard
                    </Button>
                  </div>
                  
                  <Textarea
                    value={generatedContent}
                    onChange={(e) => setGeneratedContent(e.target.value)}
                    className="min-h-40 bg-muted/50 border-border"
                    placeholder="Generated content will appear here..."
                  />
                  
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Regenerate
                    </Button>
                    <Button variant="outline" size="sm">
                      <Languages className="h-4 w-4 mr-2" />
                      Translate
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share to Social
                    </Button>
                  </div>
                </div>
              )}

              {/* AI Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <Sparkles className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold text-foreground mb-1">Storytelling</h4>
                  <p className="text-sm text-muted-foreground">Create compelling narratives for your crafts</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <Languages className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold text-foreground mb-1">Multi-Language</h4>
                  <p className="text-sm text-muted-foreground">Generate content in multiple languages</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <Share2 className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold text-foreground mb-1">Social Ready</h4>
                  <p className="text-sm text-muted-foreground">Optimized for social media sharing</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};