import React, { useState } from 'react';
import { SessionCard } from '../components/SessionCard';
import { CreateSessionModal } from '../components/CreateSessionModal';
import { Plus, Clock, Users, DollarSign } from 'lucide-react';

interface HomePageProps {
  onJoinSession: (sessionId: string) => void;
  onNavigate: (page: string) => void;
}

const mockSessions = [
  {
    id: '1',
    title: 'Perfect Pasta Carbonara',
    hostName: 'Chef Maria',
    hostAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    scheduledTime: '2024-01-15T19:00:00Z',
    duration: 20,
    price: 8,
    attendees: 12,
    maxAttendees: 25,
    status: 'upcoming' as const,
    dishImage: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400',
  },
  {
    id: '2',
    title: 'Fluffy Japanese Pancakes',
    hostName: 'Chef Yuki',
    hostAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    scheduledTime: '2024-01-15T18:30:00Z',
    duration: 15,
    price: 5,
    attendees: 8,
    maxAttendees: 20,
    status: 'live' as const,
    dishImage: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
  },
  {
    id: '3',
    title: 'Thai Green Curry Basics',
    hostName: 'Chef Som',
    hostAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    scheduledTime: '2024-01-15T20:00:00Z',
    duration: 25,
    price: 10,
    attendees: 6,
    maxAttendees: 15,
    status: 'upcoming' as const,
    dishImage: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400',
  },
];

const stats = [
  { label: 'Live Sessions', value: '23', icon: Clock, color: 'text-live' },
  { label: 'Active Chefs', value: '156', icon: Users, color: 'text-accent' },
  { label: 'Total Earned', value: '$2.4k', icon: DollarSign, color: 'text-primary' },
];

export function HomePage({ onJoinSession, onNavigate }: HomePageProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 md:pb-6">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-semibold text-text mb-4">
          Stream, Cook, Earn
        </h2>
        <p className="text-lg text-text-muted mb-6 max-w-2xl mx-auto">
          Join live cooking classes with amazing chefs or start hosting your own sessions to earn instantly.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center justify-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Host a Session</span>
          </button>
          <button
            onClick={() => onNavigate('challenges')}
            className="btn-secondary"
          >
            Join Challenge
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card text-center">
              <Icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-semibold text-text mb-1">{stat.value}</div>
              <div className="text-sm text-text-muted">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Live Sessions */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-text">Live & Upcoming Sessions</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-live rounded-full animate-pulse-live"></div>
            <span className="text-sm text-text-muted">
              {mockSessions.filter(s => s.status === 'live').length} live now
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onJoin={() => onJoinSession(session.id)}
            />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card card-hover cursor-pointer" onClick={() => onNavigate('recipes')}>
          <h4 className="text-lg font-semibold text-text mb-2">Recipe Marketplace</h4>
          <p className="text-text-muted mb-4">Browse and purchase detailed recipes from your favorite chefs</p>
          <div className="text-primary font-medium">Explore Recipes →</div>
        </div>
        
        <div className="card card-hover cursor-pointer" onClick={() => onNavigate('challenges')}>
          <h4 className="text-lg font-semibold text-text mb-2">Weekly Challenges</h4>
          <p className="text-text-muted mb-4">Compete with other home cooks and win prizes</p>
          <div className="text-primary font-medium">Join Challenge →</div>
        </div>
      </div>

      {/* Create Session Modal */}
      {showCreateModal && (
        <CreateSessionModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            onNavigate('dashboard');
          }}
        />
      )}
    </div>
  );
}