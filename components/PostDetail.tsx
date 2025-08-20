import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowLeft, Share2, Bookmark, Flag, Lightbulb, TrendingUp, TrendingDown, ExternalLink } from "lucide-react";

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

interface PostDetailProps {
  post: Post;
  onBack: () => void;
}

export function PostDetail({ post, onBack }: PostDetailProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="flex items-center space-x-4 p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-semibold text-gray-900">Post Details</h1>
        </div>
      </div>

      <div className="p-4">
        {/* Author Info */}
        <Card className="p-6 mb-6 bg-white rounded-2xl">
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={post.author.avatar} alt={post.author.name} />
              <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{post.author.name}</h2>
              <p className="text-gray-500">@{post.author.handle}</p>
              <p className="text-sm text-gray-500 mt-1">{post.timestamp}</p>
            </div>
          </div>
        </Card>

        {/* Original Post */}
        <Card className="p-6 mb-6 bg-white rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-3">Original Post</h3>
          <p className="text-lg text-gray-900 leading-relaxed mb-4">{post.originalText}</p>
        </Card>

        {/* Translation */}
        <Card className="p-6 mb-6 bg-blue-50 border border-blue-100 rounded-2xl">
          <h3 className="font-semibold text-blue-900 mb-3">Korean Translation</h3>
          <p className="text-lg text-blue-800 leading-relaxed">{post.translatedText}</p>
        </Card>

        {/* AI Analysis */}
        <Card className="p-6 mb-6 bg-amber-50 border border-amber-200 rounded-2xl">
          <div className="flex items-start space-x-3 mb-3">
            <Lightbulb className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
            <h3 className="font-semibold text-amber-900">AI Market Analysis</h3>
          </div>
          <p className="text-lg text-amber-800 leading-relaxed italic">
            {post.aiAnalysis}
          </p>
          <div className="mt-4 p-4 bg-white rounded-xl">
            <h4 className="font-medium text-gray-900 mb-2">Analysis Confidence</h4>
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '87%' }}></div>
              </div>
              <span className="text-sm font-medium text-gray-700">87%</span>
            </div>
          </div>
        </Card>

        {/* Related Companies */}
        <Card className="p-6 mb-6 bg-white rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4">Related Companies</h3>
          <div className="grid grid-cols-1 gap-4">
            {post.relatedStocks.map((stock) => (
              <div
                key={stock.ticker}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <span className="font-bold text-gray-700">{stock.ticker[0]}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{stock.ticker}</h4>
                    <p className="text-sm text-gray-500">{stock.company}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">${stock.price.toFixed(2)}</p>
                  <div className="flex items-center justify-end space-x-1">
                    {stock.change >= 0 ? (
                      <TrendingUp className="w-4 h-4 text-success" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-destructive" />
                    )}
                    <span className={`font-medium ${stock.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {stock.changePercent > 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Button variant="outline" className="h-12">
            <Share2 className="w-5 h-5 mr-2" />
            Share
          </Button>
          <Button variant="outline" className="h-12">
            <Bookmark className="w-5 h-5 mr-2" />
            Save
          </Button>
          <Button variant="outline" className="h-12">
            <Flag className="w-5 h-5 mr-2" />
            Report
          </Button>
        </div>
      </div>
    </div>
  );
}