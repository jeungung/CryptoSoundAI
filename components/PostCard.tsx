import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Share2, Bookmark, Flag, Lightbulb, TrendingUp, TrendingDown } from "lucide-react";

interface Stock {
  ticker: string;
  company: string;
  price: number;
  change: number;
  changePercent: number;
  logo?: string;
}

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
  relatedStocks: Stock[];
}

interface PostCardProps {
  post: Post;
  onPostClick: (post: Post) => void;
}

export function PostCard({ post, onPostClick }: PostCardProps) {
  return (
    <Card className="p-4 mb-4 bg-white shadow-sm border border-gray-100 rounded-2xl">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-3">
        <Avatar className="w-10 h-10">
          <AvatarImage src={post.author.avatar} alt={post.author.name} />
          <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
            <span className="text-sm text-gray-500">@{post.author.handle}</span>
          </div>
          <p className="text-sm text-gray-500">{post.timestamp}</p>
        </div>
      </div>

      {/* Original Text */}
      <div className="mb-3">
        <p className="text-gray-900 font-medium leading-relaxed">{post.originalText}</p>
      </div>

      {/* Translated Text */}
      <div className="mb-4 p-3 bg-gray-50 rounded-xl">
        <p className="text-gray-700 leading-relaxed">{post.translatedText}</p>
      </div>

      {/* AI Analysis */}
      <div className="mb-4 p-3 bg-blue-50 rounded-xl border border-blue-100">
        <div className="flex items-start space-x-2">
          <Lightbulb className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-blue-900 mb-1">AI Analysis</p>
            <p className="text-blue-800 text-sm italic leading-relaxed">{post.aiAnalysis}</p>
          </div>
        </div>
      </div>

      {/* Related Stocks */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Related Stocks</p>
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {post.relatedStocks.map((stock) => (
            <div
              key={stock.ticker}
              className="flex-shrink-0 bg-white border border-gray-200 rounded-xl p-3 min-w-[120px] shadow-sm"
            >
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-gray-600">{stock.ticker[0]}</span>
                </div>
                <span className="font-semibold text-gray-900 text-sm">{stock.ticker}</span>
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">${stock.price.toFixed(2)}</p>
                <div className="flex items-center space-x-1">
                  {stock.change >= 0 ? (
                    <TrendingUp className="w-3 h-3 text-success" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-destructive" />
                  )}
                  <span className={`text-xs font-medium ${stock.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                    {stock.changePercent > 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-500 hover:text-gray-700"
          onClick={() => onPostClick(post)}
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-500 hover:text-gray-700"
        >
          <Bookmark className="w-4 h-4 mr-2" />
          Save
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-500 hover:text-gray-700"
        >
          <Flag className="w-4 h-4 mr-2" />
          Report
        </Button>
      </div>
    </Card>
  );
}