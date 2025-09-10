import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ShoppingCart, Sparkles, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  artisan: {
    name: string;
    location: string;
    avatar: string;
  };
  category: string;
  aiStory: string;
  isLiked?: boolean;
}

export const ProductCard = ({ 
  name, 
  price, 
  image, 
  artisan, 
  category, 
  aiStory,
  isLiked = false 
}: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-craft transition-all duration-300 bg-card border-border">
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
          <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
        </button>
        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
          {category}
        </Badge>
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-center space-x-2 mb-3">
          <img 
            src={artisan.avatar} 
            alt={artisan.name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{artisan.name}</p>
            <div className="flex items-center text-xs text-muted-foreground">
              <MapPin className="h-3 w-3 mr-1" />
              {artisan.location}
            </div>
          </div>
        </div>
        
        <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2">{name}</h3>
        
        <div className="mb-4">
          <div className="flex items-center space-x-1 mb-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI Story</span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-3">{aiStory}</p>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${price}</span>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              View Details
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};