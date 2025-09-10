import potteryImage from "@/assets/product-pottery.jpg";
import textileImage from "@/assets/product-textile.jpg";
import woodImage from "@/assets/product-wood.jpg";
import jewelryImage from "@/assets/product-jewelry.jpg";

export interface Artisan {
  id: string;
  name: string;
  location: string;
  avatar: string;
  bio: string;
  specialties: string[];
  joinedDate: string;
  totalProducts: number;
  rating: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  artisan: Artisan;
  category: string;
  aiStory: string;
  description: string;
  materials: string[];
  dimensions: string;
  isLiked: boolean;
  inStock: boolean;
}

export const mockArtisans: Artisan[] = [
  {
    id: "1",
    name: "Elena Martinez",
    location: "Santa Fe, New Mexico",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=150&h=150&fit=crop&crop=face",
    bio: "Traditional potter specializing in Native American-inspired ceramics with over 15 years of experience.",
    specialties: ["Pottery", "Ceramics", "Traditional Glazing"],
    joinedDate: "2020-03-15",
    totalProducts: 47,
    rating: 4.9
  },
  {
    id: "2", 
    name: "Marcus Thompson",
    location: "Portland, Oregon",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    bio: "Master woodworker creating heirloom furniture and decorative pieces using sustainable materials.",
    specialties: ["Woodworking", "Furniture", "Carving"],
    joinedDate: "2019-08-22",
    totalProducts: 32,
    rating: 4.8
  },
  {
    id: "3",
    name: "Aria Patel",
    location: "Burlington, Vermont", 
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    bio: "Textile artist blending traditional weaving techniques with contemporary design sensibilities.",
    specialties: ["Weaving", "Textiles", "Natural Dyes"],
    joinedDate: "2021-01-10",
    totalProducts: 28,
    rating: 4.7
  },
  {
    id: "4",
    name: "James Chen",
    location: "Asheville, North Carolina",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face", 
    bio: "Jewelry artisan specializing in unique pieces incorporating natural gemstones and recycled metals.",
    specialties: ["Jewelry", "Metalwork", "Gemstone Setting"],
    joinedDate: "2020-11-05",
    totalProducts: 62,
    rating: 4.9
  }
];

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Sunrise Ceramic Bowl",
    price: 78,
    image: potteryImage,
    artisan: mockArtisans[0],
    category: "Pottery",
    aiStory: "Born from the desert sands of New Mexico, this bowl captures the warmth of sunrise over ancient mesas. Elena's hands shaped this piece during the golden hour, infusing it with the spirit of dawn. The earthy glaze reflects centuries of Pueblo pottery traditions, while the organic form speaks to the timeless connection between earth and artist.",
    description: "Handcrafted ceramic bowl with natural earth-tone glaze",
    materials: ["Stoneware clay", "Natural minerals", "Lead-free glaze"],
    dimensions: "6\" diameter x 3\" height",
    isLiked: true,
    inStock: true
  },
  {
    id: "2", 
    name: "Mountain Mist Scarf",
    price: 145,
    image: textileImage,
    artisan: mockArtisans[2],
    category: "Textiles",
    aiStory: "Woven on a crisp Vermont morning when mist danced between the mountains, this scarf carries the essence of that magical moment. Aria's loom sang as threads of naturally-dyed wool intertwined, creating patterns that echo the rolling hills and changing seasons. Each fiber tells a story of sustainability and timeless craftsmanship.",
    description: "Hand-woven wool scarf with natural dye patterns",
    materials: ["Merino wool", "Natural plant dyes", "Organic cotton"],
    dimensions: "72\" x 18\"",
    isLiked: false,
    inStock: true
  },
  {
    id: "3",
    name: "Heirloom Jewelry Box", 
    price: 220,
    image: woodImage,
    artisan: mockArtisans[1],
    category: "Woodwork",
    aiStory: "Carved from a fallen oak that witnessed a century of seasons, this jewelry box holds memories yet to be made. Marcus discovered the perfect grain while walking through Oregon's ancient forests, seeing in the wood's natural patterns the story waiting to be told. His hands revealed the beauty hidden within, creating a treasure chest for life's precious moments.",
    description: "Hand-carved wooden jewelry box with intricate details",
    materials: ["Reclaimed oak", "Natural wood stain", "Brass hardware"],
    dimensions: "8\" x 6\" x 4\"",
    isLiked: true,
    inStock: true
  },
  {
    id: "4",
    name: "Moonstone Harmony Necklace",
    price: 189,
    image: jewelryImage,
    artisan: mockArtisans[3],
    category: "Jewelry",
    aiStory: "Inspired by the gentle glow of moonlight on mountain streams, this necklace captures the serene beauty of nature's quiet moments. James selected each moonstone for its unique luminescence, setting them in recycled silver that has been given new life. The flowing design mirrors water over stones, creating a piece that embodies tranquility and renewal.", 
    description: "Sterling silver necklace featuring natural moonstone",
    materials: ["Recycled sterling silver", "Natural moonstone", "Eco-friendly polish"],
    dimensions: "18\" chain with 1.5\" pendant",
    isLiked: false,
    inStock: true
  },
  {
    id: "5",
    name: "Desert Bloom Vase",
    price: 95,
    image: potteryImage,
    artisan: mockArtisans[0],
    category: "Pottery", 
    aiStory: "Shaped like a desert flower reaching toward the sky, this vase embodies resilience and beauty. Elena crafted it during the spring bloom season, when cacti flowers painted the landscape in vibrant colors. The subtle variations in the glaze mirror the way desert light changes throughout the day, making each viewing a new discovery.",
    description: "Tall ceramic vase with desert-inspired glazing",
    materials: ["Stoneware clay", "Copper-infused glaze", "Natural oxides"],
    dimensions: "12\" height x 5\" diameter",
    isLiked: false,
    inStock: true
  },
  {
    id: "6",
    name: "Forest Whisper Throw",
    price: 167,
    image: textileImage,
    artisan: mockArtisans[2],
    category: "Textiles",
    aiStory: "Woven with the patience of ancient trees, this throw captures the quiet wisdom of the forest. Aria gathered inspiration during long walks through Vermont woodlands, where dappled sunlight and rustling leaves spoke in colors only an artist's eye could translate. The soft texture invites you to wrap yourself in nature's embrace, bringing the serenity of the woods into your home.",
    description: "Handwoven wool throw with forest-inspired patterns",
    materials: ["Alpaca wool", "Organic cotton", "Natural indigo dye"],
    dimensions: "60\" x 48\"",
    isLiked: true,
    inStock: true
  }
];

export const categories = [
  "All",
  "Pottery", 
  "Textiles",
  "Woodwork",
  "Jewelry",
  "Glasswork",
  "Metalwork",
  "Leather",
  "Ceramics"
];

export const locations = [
  "All Locations",
  "Santa Fe, New Mexico",
  "Portland, Oregon", 
  "Burlington, Vermont",
  "Asheville, North Carolina",
  "Austin, Texas",
  "Sedona, Arizona"
];