import { Button } from "./ui/button";
import { Bell, X } from "lucide-react";
import { useState } from "react";

interface AlertBannerProps {
  onRefresh: () => void;
}

export function AlertBanner({ onRefresh }: AlertBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 transform transition-transform duration-300 ease-out">
      <div className="mx-4 mt-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg border border-blue-400/20">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Bell className="w-4 h-4 text-white animate-pulse" />
            </div>
            <div>
              <p className="text-white font-medium">New updates available</p>
              <p className="text-white/80 text-sm">Tap to refresh and see latest posts</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              onClick={onRefresh}
              className="bg-white/20 hover:bg-white/30 text-white border-white/30 h-8 px-3"
            >
              Refresh
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsVisible(false)}
              className="text-white hover:bg-white/20 h-8 w-8 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}