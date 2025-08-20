import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Switch } from "./ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ArrowLeft, Moon, Sun, Globe, Bell, Users, LogOut, Trash2, Plus } from "lucide-react";
import { useState } from "react";

interface SettingsProps {
  onBack: () => void;
  onLogout: () => void;
}

export function Settings({ onBack, onLogout }: SettingsProps) {
  const [autoTranslate, setAutoTranslate] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const trackedInfluencers = [
    { name: "Elon Musk", handle: "@elonmusk", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" },
    { name: "CZ", handle: "@cz_binance", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" },
    { name: "Cathie Wood", handle: "@cathiedwood", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face" },
    { name: "Warren Buffett", handle: "@warrenbuffett", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face" },
  ];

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
          <h1 className="font-semibold text-gray-900">Settings</h1>
        </div>
      </div>

      <div className="p-4">
        {/* Profile Section */}
        <Card className="p-6 mb-6 bg-white rounded-2xl">
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">John Doe</h2>
              <p className="text-gray-500">john.doe@gmail.com</p>
            </div>
          </div>
        </Card>

        {/* App Preferences */}
        <Card className="p-6 mb-6 bg-white rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4">App Preferences</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Globe className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Auto-translate</p>
                  <p className="text-sm text-gray-500">Translate posts to Korean</p>
                </div>
              </div>
              <Switch
                checked={autoTranslate}
                onCheckedChange={setAutoTranslate}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-medium text-gray-900">Push Notifications</p>
                  <p className="text-sm text-gray-500">Get notified of new posts</p>
                </div>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {darkMode ? <Moon className="w-5 h-5 text-gray-500" /> : <Sun className="w-5 h-5 text-gray-500" />}
                <div>
                  <p className="font-medium text-gray-900">Dark Mode</p>
                  <p className="text-sm text-gray-500">Switch app theme</p>
                </div>
              </div>
              <Switch
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </div>
          </div>
        </Card>

        {/* Tracked Influencers */}
        <Card className="p-6 mb-6 bg-white rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-gray-500" />
              <h3 className="font-semibold text-gray-900">Tracked Authors</h3>
            </div>
            <Button size="sm" variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          <div className="space-y-3">
            {trackedInfluencers.map((influencer, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={influencer.avatar} alt={influencer.name} />
                    <AvatarFallback>{influencer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-gray-900">{influencer.name}</p>
                    <p className="text-sm text-gray-500">{influencer.handle}</p>
                  </div>
                </div>
                <Button size="sm" variant="ghost" className="text-gray-400 hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Account Actions */}
        <Card className="p-6 mb-8 bg-white rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4">Account</h3>
          
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start text-gray-700 hover:text-gray-900"
            >
              <Globe className="w-5 h-5 mr-3" />
              Language Settings
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start text-gray-700 hover:text-gray-900"
            >
              <Bell className="w-5 h-5 mr-3" />
              Notification Settings
            </Button>
            
            <Button
              variant="outline"
              onClick={onLogout}
              className="w-full justify-start text-destructive hover:text-destructive border-destructive/20 hover:bg-destructive/5"
            >
              <LogOut className="w-5 h-5 mr-3" />
              Logout from Google
            </Button>
          </div>
        </Card>

        {/* App Info */}
        <div className="text-center text-sm text-gray-500 mb-8">
          <p>MarketPulse v1.0.0</p>
          <p className="mt-1">© 2025 MarketPulse. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}