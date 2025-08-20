import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { PostCard } from "./PostCard";
import { AlertBanner } from "./AlertBanner";
import { Settings, Radar, TrendingUp } from "lucide-react";

interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    handle: string;
  };
  timestamp: string;
  originalText: string;
  translatedText: string;
  aiAnalysis: string;
  relatedStocks: Array<{
    ticker: string;
    company: string;
    price: number;
    change: number;
    changePercent: number;
    logo?: string;
  }>;
}

interface HomeFeedProps {
  onPostClick: (post: Post) => void;
  onSettingsClick: () => void;
}

export function HomeFeed({ onPostClick, onSettingsClick }: HomeFeedProps) {
  const [showAlert, setShowAlert] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);

  // Mock data
  const mockPosts: Post[] = [
    {
      id: "1",
      author: {
        name: "Elon Musk",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        handle: "elonmusk"
      },
      timestamp: "2m ago",
      originalText: "Tesla's new battery technology is revolutionary. We're looking at 50% more efficiency and faster charging times. The future of EVs is here! 🚗⚡",
      translatedText: "테슬라의 새로운 배터리 기술은 혁신적입니다. 50% 더 높은 효율성과 더 빠른 충전 시간을 보고 있습니다. 전기차의 미래가 여기에 있습니다! 🚗⚡",
      aiAnalysis: "Highly bullish sentiment for Tesla. Battery breakthrough announcements typically drive significant stock movement. Positive outlook for EV sector overall.",
      relatedStocks: [
        { ticker: "TSLA", company: "Tesla", price: 248.50, change: 12.30, changePercent: 5.21 },
        { ticker: "PANW", company: "Panasonic", price: 89.20, change: 2.10, changePercent: 2.41 },
        { ticker: "NIO", company: "NIO Inc", price: 45.80, change: 1.85, changePercent: 4.21 },
        { ticker: "BYD", company: "BYD Co", price: 78.90, change: -0.45, changePercent: -0.57 }
      ]
    },
    {
      id: "2",
      author: {
        name: "CZ",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        handle: "cz_binance"
      },
      timestamp: "15m ago",
      originalText: "The crypto market is showing strong institutional adoption. Major banks are finally embracing digital assets. This is just the beginning! 📈💎",
      translatedText: "암호화폐 시장은 강력한 기관 채택을 보여주고 있습니다. 주요 은행들이 마침내 디지털 자산을 받아들이고 있습니다. 이것은 단지 시작일 뿐입니다! 📈💎",
      aiAnalysis: "Strong bullish signal for cryptocurrency sector. Institutional adoption is a key driver for long-term crypto growth. Expect positive impact on major crypto assets.",
      relatedStocks: [
        { ticker: "BTC", company: "Bitcoin", price: 43250.00, change: 1840.50, changePercent: 4.45 },
        { ticker: "ETH", company: "Ethereum", price: 2680.30, change: 125.80, changePercent: 4.92 },
        { ticker: "COIN", company: "Coinbase", price: 156.70, change: 8.90, changePercent: 6.02 },
        { ticker: "MSTR", company: "MicroStrategy", price: 445.20, change: -5.30, changePercent: -1.18 }
      ]
    },
    {
      id: "3",
      author: {
        name: "Cathie Wood",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
        handle: "cathiedwood"
      },
      timestamp: "32m ago",
      originalText: "AI disruption is accelerating faster than we anticipated. Companies that don't adapt will be left behind. The transformation is already happening. 🤖",
      translatedText: "AI 파괴는 우리가 예상했던 것보다 빠르게 가속화되고 있습니다. 적응하지 않는 기업들은 뒤처질 것입니다. 변화는 이미 일어나고 있습니다. 🤖",
      aiAnalysis: "Bullish on AI and tech innovation stocks. Suggests rotation into AI-focused companies. Traditional sectors may face pressure from disruption.",
      relatedStocks: [
        { ticker: "NVDA", company: "NVIDIA", price: 875.60, change: 28.40, changePercent: 3.35 },
        { ticker: "GOOGL", company: "Alphabet", price: 142.80, change: 4.20, changePercent: 3.03 },
        { ticker: "MSFT", company: "Microsoft", price: 378.90, change: -2.10, changePercent: -0.55 },
        { ticker: "AMD", company: "AMD", price: 184.70, change: 6.80, changePercent: 3.82 }
      ]
    }
  ];

  useEffect(() => {
    setPosts(mockPosts);
    // Simulate new posts alert
    const timer = setTimeout(() => {
      setShowAlert(true);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setShowAlert(false);
    // In a real app, this would fetch new posts
    console.log("Refreshing posts...");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Alert Banner */}
      {showAlert && <AlertBanner onRefresh={handleRefresh} />}
      
      {/* Header */}
      <div className={`sticky top-0 z-40 bg-white border-b border-gray-200 ${showAlert ? 'pt-20' : ''} transition-all duration-300`}>
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Radar className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-semibold text-gray-900">MarketPulse</h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onSettingsClick}
            className="p-2"
          >
            <Avatar className="w-8 h-8">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </Button>
        </div>
      </div>

      {/* Feed */}
      <div className="p-4 pb-20">
        {/* Status indicator */}
        <div className="flex items-center justify-center space-x-2 mb-6 p-3 bg-white rounded-xl border border-gray-100">
          <div className="w-2 h-2 bg-success rounded-full pulse-animation"></div>
          <span className="text-sm text-gray-600">Live monitoring active</span>
          <TrendingUp className="w-4 h-4 text-success" />
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onPostClick={onPostClick}
            />
          ))}
        </div>

        {/* Loading indicator */}
        <div className="text-center py-8">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-gray-500 mt-2">Loading more posts...</p>
        </div>
      </div>
    </div>
  );
}