import { Button } from "./ui/button";
import { Activity, TrendingUp, Radar } from "lucide-react";

interface SplashScreenProps {
  onSignIn: () => void;
}

export function SplashScreen({ onSignIn }: SplashScreenProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      {/* App Logo */}
      <div className="mb-8 relative">
        <div className="relative flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary to-primary/80 rounded-3xl shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/60 rounded-3xl animate-pulse opacity-50"></div>
          <div className="relative flex items-center justify-center">
            <Radar className="w-8 h-8 text-white" />
            <TrendingUp className="w-6 h-6 text-white absolute -bottom-1 -right-1" />
          </div>
        </div>
        
        {/* Pulse rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-28 h-28 border-2 border-primary/20 rounded-full animate-ping"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 border border-primary/10 rounded-full animate-ping animation-delay-75"></div>
        </div>
      </div>

      {/* App Name */}
      <div className="text-center mb-2">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">MarketPulse</h1>
        <p className="text-gray-600 text-lg">Get real-time market-moving insights</p>
      </div>

      {/* Features list */}
      <div className="mt-8 mb-12 space-y-4 text-center">
        <div className="flex items-center justify-center space-x-3">
          <Activity className="w-5 h-5 text-primary" />
          <span className="text-gray-700">Real-time social monitoring</span>
        </div>
        <div className="flex items-center justify-center space-x-3">
          <TrendingUp className="w-5 h-5 text-success" />
          <span className="text-gray-700">AI-powered market analysis</span>
        </div>
        <div className="flex items-center justify-center space-x-3">
          <Radar className="w-5 h-5 text-blue-500" />
          <span className="text-gray-700">Instant translation &amp; alerts</span>
        </div>
      </div>

      {/* Sign in button */}
      <div className="w-full max-w-sm">
        <Button 
          onClick={onSignIn}
          className="w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 shadow-sm h-12 text-base"
        >
          <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Sign in with Google
        </Button>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center">
        <p className="text-sm text-gray-500">
          By signing in, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
}