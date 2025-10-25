import React, { useState } from 'react';
import { Trophy, Clock, Users, DollarSign, Upload, Camera } from 'lucide-react';

interface ChallengesProps {
  onNavigate: (page: string) => void;
}

const mockChallenges = [
  {
    id: '1',
    title: 'Sunday Supper Challenge',
    theme: 'Comfort Food Classics',
    description: 'Create your best comfort food dish and compete with fellow home cooks',
    startTime: '2024-01-21T18:00:00Z',
    duration: 60,
    prizePool: 150,
    participants: 24,
    maxParticipants: 50,
    entryFee: 3,
    status: 'upcoming' as const,
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400',
  },
  {
    id: '2',
    title: 'Quick Bites Challenge',
    theme: '15-Minute Meals',
    description: 'Show us your fastest and most delicious quick meal',
    startTime: '2024-01-19T19:30:00Z',
    duration: 30,
    prizePool: 85,
    participants: 18,
    maxParticipants: 30,
    entryFee: 2,
    status: 'active' as const,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400',
  },
];

const mockSubmissions = [
  {
    id: '1',
    challengeId: '2',
    username: 'ChefMike',
    dishName: 'Spicy Garlic Noodles',
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=300',
    votes: 12,
    rank: 1,
  },
  {
    id: '2',
    challengeId: '2',
    username: 'CookingQueen',
    dishName: 'Avocado Toast Deluxe',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300',
    votes: 9,
    rank: 2,
  },
  {
    id: '3',
    challengeId: '2',
    username: 'FoodieJan',
    dishName: 'Crispy Chicken Wrap',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300',
    votes: 7,
    rank: 3,
  },
];

export function Challenges({ onNavigate }: ChallengesProps) {
  const [selectedChallenge, setSelectedChallenge] = useState(mockChallenges[1]);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getStatusDisplay = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-live/10 text-live">
            <div className="w-2 h-2 bg-live rounded-full mr-1 animate-pulse-live"></div>
            Active
          </span>
        );
      case 'upcoming':
        return (
          <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
            Upcoming
          </span>
        );
      default:
        return (
          <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-text-muted">
            Ended
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 md:pb-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-text mb-4">
          Cook-Along Challenges
        </h1>
        <p className="text-lg text-text-muted mb-6 max-w-2xl mx-auto">
          Compete with fellow home cooks, win prizes, and showcase your culinary creativity
        </p>
      </div>

      {/* Active Challenges */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-text mb-4">Current Challenges</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockChallenges.map((challenge) => (
            <div key={challenge.id} className="card card-hover overflow-hidden">
              <div className="relative h-48 -m-4 mb-4">
                <img
                  src={challenge.image}
                  alt={challenge.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  {getStatusDisplay(challenge.status)}
                </div>
                <div className="absolute top-3 right-3 bg-surface-glass backdrop-blur-sm px-2 py-1 rounded-md">
                  <div className="flex items-center space-x-1 text-xs font-medium text-text">
                    <Trophy className="h-3 w-3" />
                    <span>${challenge.prizePool}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-semibold text-text">{challenge.title}</h3>
                  <p className="text-sm text-primary font-medium">{challenge.theme}</p>
                  <p className="text-sm text-text-muted mt-1">{challenge.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-text-muted">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{formatTime(challenge.startTime)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{challenge.participants}/{challenge.maxParticipants}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedChallenge(challenge);
                    if (challenge.status === 'active') {
                      setShowSubmissionModal(true);
                    }
                  }}
                  className={`w-full py-2 px-4 rounded-md font-medium transition-all duration-150 flex items-center justify-center space-x-2 ${
                    challenge.status === 'active'
                      ? 'bg-live hover:bg-red-600 text-white'
                      : 'btn-primary'
                  }`}
                >
                  <DollarSign className="h-4 w-4" />
                  <span>
                    {challenge.status === 'active' 
                      ? 'Submit Entry' 
                      : `Join for $${challenge.entryFee}`
                    }
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Leaderboard */}
      {selectedChallenge.status === 'active' && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-text">Live Leaderboard</h2>
            <div className="flex items-center space-x-2 text-live">
              <div className="w-2 h-2 bg-live rounded-full animate-pulse-live"></div>
              <span className="text-sm font-medium">Voting Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockSubmissions.map((submission) => (
              <div key={submission.id} className="relative border border-border rounded-lg overflow-hidden hover:shadow-card-hover transition-shadow">
                <div className="relative">
                  <img
                    src={submission.image}
                    alt={submission.dishName}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-surface-glass backdrop-blur-sm px-2 py-1 rounded-md">
                    <span className="text-xs font-medium text-text">#{submission.rank}</span>
                  </div>
                  <div className="absolute top-2 right-2 bg-surface-glass backdrop-blur-sm px-2 py-1 rounded-md">
                    <div className="flex items-center space-x-1 text-xs font-medium text-text">
                      <Trophy className="h-3 w-3" />
                      <span>{submission.votes}</span>
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-medium text-text text-sm">{submission.dishName}</h4>
                  <p className="text-xs text-text-muted">by {submission.username}</p>
                  <button className="w-full mt-2 btn-secondary text-xs py-1">
                    Vote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submission Modal */}
      {showSubmissionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-text mb-4">
                Submit Your Entry
              </h3>
              <p className="text-sm text-text-muted mb-4">
                Challenge: {selectedChallenge.theme}
              </p>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Dish Name
                  </label>
                  <input
                    type="text"
                    placeholder="What did you make?"
                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Description
                  </label>
                  <textarea
                    placeholder="Tell us about your creation..."
                    rows={3}
                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Photo
                  </label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                    <Camera className="h-8 w-8 text-text-muted mx-auto mb-2" />
                    <p className="text-sm text-text-muted mb-2">Upload a photo of your dish</p>
                    <button
                      type="button"
                      className="btn-secondary flex items-center space-x-2 mx-auto"
                    >
                      <Upload className="h-4 w-4" />
                      <span>Choose File</span>
                    </button>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowSubmissionModal(false)}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowSubmissionModal(false);
                    }}
                    className="flex-1 btn-primary"
                  >
                    Submit Entry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}