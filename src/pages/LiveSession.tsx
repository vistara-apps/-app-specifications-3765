import React, { useState, useEffect } from 'react';
import { StreamPlayer } from '../components/StreamPlayer';
import { TipButton } from '../components/TipButton';
import { ChatBox } from '../components/ChatBox';
import { RecipeCard } from '../components/RecipeCard';
import { ArrowLeft, Users, Heart, DollarSign } from 'lucide-react';

interface LiveSessionProps {
  sessionId: string | null;
  onBack: () => void;
}

const mockSession = {
  id: '1',
  title: 'Perfect Pasta Carbonara',
  hostName: 'Chef Maria',
  hostAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
  isLive: true,
  viewerCount: 24,
  duration: 18,
  totalTips: 156,
  streamUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
};

const mockRecipe = {
  id: 'recipe-1',
  title: 'Authentic Carbonara Recipe',
  description: 'Complete recipe with Chef Maria\'s secret techniques',
  price: 3,
  ingredients: [
    '400g spaghetti',
    '200g guanciale',
    '4 large eggs',
    '100g Pecorino Romano',
    'Black pepper',
    'Sea salt'
  ],
  steps: [
    'Bring a large pot of salted water to boil',
    'Cut guanciale into small cubes',
    'Whisk eggs with grated cheese',
    'Cook pasta until al dente',
    'Render fat from guanciale',
    'Combine everything off heat'
  ],
  imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400'
};

export function LiveSession({ sessionId, onBack }: LiveSessionProps) {
  const [showRecipe, setShowRecipe] = useState(false);
  const [viewerCount, setViewerCount] = useState(mockSession.viewerCount);

  // Simulate live viewer count changes
  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!sessionId) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-text-muted">No session selected</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 md:pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-text-muted hover:text-text transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Home</span>
        </button>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-live">
            <div className="w-2 h-2 bg-live rounded-full animate-pulse-live"></div>
            <span className="text-sm font-medium">LIVE</span>
          </div>
          <div className="flex items-center space-x-1 text-text-muted">
            <Users className="h-4 w-4" />
            <span className="text-sm">{viewerCount} watching</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Stream Area */}
        <div className="lg:col-span-3 space-y-4">
          {/* Stream Player */}
          <StreamPlayer
            streamUrl={mockSession.streamUrl}
            isLive={mockSession.isLive}
            title={mockSession.title}
          />

          {/* Session Info */}
          <div className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-xl font-semibold text-text mb-2">
                  {mockSession.title}
                </h1>
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={mockSession.hostAvatar}
                    alt={mockSession.hostName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-text">{mockSession.hostName}</p>
                    <p className="text-sm text-text-muted">
                      {mockSession.duration} minutes • ${mockSession.totalTips} in tips
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2">
                <TipButton
                  hostName={mockSession.hostName}
                  onTipSent={(amount) => console.log(`Tip sent: $${amount}`)}
                />
                <button
                  onClick={() => setShowRecipe(true)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Heart className="h-4 w-4" />
                  <span>Get Recipe</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Chat (shown on mobile only) */}
          <div className="lg:hidden">
            <ChatBox sessionId={sessionId} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Desktop Chat */}
          <div className="hidden lg:block">
            <ChatBox sessionId={sessionId} />
          </div>

          {/* Quick Stats */}
          <div className="card">
            <h3 className="font-semibold text-text mb-3">Session Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Viewers</span>
                <span className="text-text font-medium">{viewerCount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Tips Received</span>
                <span className="text-text font-medium">${mockSession.totalTips}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Duration</span>
                <span className="text-text font-medium">{mockSession.duration}min</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recipe Modal */}
      {showRecipe && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal w-full max-w-md max-h-[90vh] overflow-y-auto">
            <RecipeCard
              recipe={mockRecipe}
              onClose={() => setShowRecipe(false)}
              onPurchase={() => {
                console.log('Recipe purchased');
                setShowRecipe(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}