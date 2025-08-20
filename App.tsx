import { useState } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { HomeFeed } from "./components/HomeFeed";
import { PostDetail } from "./components/PostDetail";
import { Settings } from "./components/Settings";

type Screen = "splash" | "home" | "post-detail" | "settings";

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

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const handleSignIn = () => {
    setCurrentScreen("home");
  };

  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
    setCurrentScreen("post-detail");
  };

  const handleSettingsClick = () => {
    setCurrentScreen("settings");
  };

  const handleBackToHome = () => {
    setCurrentScreen("home");
    setSelectedPost(null);
  };

  const handleLogout = () => {
    setCurrentScreen("splash");
    setSelectedPost(null);
  };

  return (
    <div className="size-full max-w-md mx-auto bg-white relative overflow-hidden">
      {currentScreen === "splash" && (
        <SplashScreen onSignIn={handleSignIn} />
      )}
      
      {currentScreen === "home" && (
        <HomeFeed 
          onPostClick={handlePostClick}
          onSettingsClick={handleSettingsClick}
        />
      )}
      
      {currentScreen === "post-detail" && selectedPost && (
        <PostDetail 
          post={selectedPost}
          onBack={handleBackToHome}
        />
      )}
      
      {currentScreen === "settings" && (
        <Settings 
          onBack={handleBackToHome}
          onLogout={handleLogout}
        />
      )}

      {/* Mock Push Notification (iOS Style) */}
      {currentScreen === "home" && (
        <div className="fixed top-2 left-4 right-4 z-50 opacity-0 hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-4 transform -translate-y-full hover:translate-y-0 transition-transform duration-300">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold">MP</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 text-sm">Elon Musk posted something new</p>
                <p className="text-gray-600 text-xs leading-tight">Tesla's new battery technology is revolutionary. We're looking at 50% more...</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}