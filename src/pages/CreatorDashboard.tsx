import React, { useState } from 'react';
import { 
  DollarSign, 
  Users, 
  Calendar, 
  TrendingUp,
  Plus,
  Eye,
  Heart,
  BarChart3
} from 'lucide-react';
import { CreateSessionModal } from '../components/CreateSessionModal';

interface CreatorDashboardProps {
  onNavigate: (page: string) => void;
}

const mockStats = {
  totalEarnings: 1247,
  totalSessions: 23,
  totalAttendees: 486,
  avgRating: 4.8,
  thisMonth: {
    earnings: 345,
    sessions: 8,
    attendees: 167,
  }
};

const mockSessions = [
  {
    id: '1',
    title: 'Perfect Pasta Carbonara',
    date: '2024-01-15',
    attendees: 24,
    earnings: 192,
    tips: 45,
    status: 'completed',
  },
  {
    id: '2',
    title: 'Fluffy Japanese Pancakes',
    date: '2024-01-18',
    attendees: 18,
    earnings: 90,
    tips: 23,
    status: 'upcoming',
  },
  {
    id: '3',
    title: 'Thai Green Curry Basics',
    date: '2024-01-20',
    attendees: 0,
    earnings: 0,
    tips: 0,
    status: 'scheduled',
  },
];

export function CreatorDashboard({ onNavigate }: CreatorDashboardProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 md:pb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-text mb-2">Creator Dashboard</h1>
          <p className="text-text-muted">Track your cooking sessions and earnings</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4" />
          <span>New Session</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">Total Earnings</p>
              <p className="text-2xl font-semibold text-text">${mockStats.totalEarnings}</p>
              <p className="text-xs text-accent">+${mockStats.thisMonth.earnings} this month</p>
            </div>
            <DollarSign className="h-8 w-8 text-primary" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">Total Sessions</p>
              <p className="text-2xl font-semibold text-text">{mockStats.totalSessions}</p>
              <p className="text-xs text-accent">+{mockStats.thisMonth.sessions} this month</p>
            </div>
            <Calendar className="h-8 w-8 text-primary" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">Total Attendees</p>
              <p className="text-2xl font-semibold text-text">{mockStats.totalAttendees}</p>
              <p className="text-xs text-accent">+{mockStats.thisMonth.attendees} this month</p>
            </div>
            <Users className="h-8 w-8 text-primary" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">Avg Rating</p>
              <p className="text-2xl font-semibold text-text">{mockStats.avgRating}</p>
              <p className="text-xs text-accent">⭐ Excellent</p>
            </div>
            <TrendingUp className="h-8 w-8 text-primary" />
          </div>
        </div>
      </div>

      {/* Recent Sessions */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-text">Recent Sessions</h2>
          <button
            onClick={() => onNavigate('analytics')}
            className="btn-secondary flex items-center space-x-2"
          >
            <BarChart3 className="h-4 w-4" />
            <span>View Analytics</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-text">Session</th>
                <th className="text-left py-3 px-4 font-medium text-text">Date</th>
                <th className="text-center py-3 px-4 font-medium text-text">Attendees</th>
                <th className="text-center py-3 px-4 font-medium text-text">Earnings</th>
                <th className="text-center py-3 px-4 font-medium text-text">Tips</th>
                <th className="text-center py-3 px-4 font-medium text-text">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockSessions.map((session) => (
                <tr key={session.id} className="border-b border-border hover:bg-bg-secondary">
                  <td className="py-3 px-4">
                    <div className="font-medium text-text">{session.title}</div>
                  </td>
                  <td className="py-3 px-4 text-text-muted">
                    {new Date(session.date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Users className="h-4 w-4 text-text-muted" />
                      <span className="text-text">{session.attendees}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <DollarSign className="h-4 w-4 text-accent" />
                      <span className="text-text font-medium">{session.earnings}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Heart className="h-4 w-4 text-primary" />
                      <span className="text-text">{session.tips}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      session.status === 'completed' 
                        ? 'bg-accent/10 text-accent'
                        : session.status === 'upcoming'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-gray-100 text-text-muted'
                    }`}>
                      {session.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="card card-hover cursor-pointer" onClick={() => setShowCreateModal(true)}>
          <div className="text-center">
            <Plus className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-text mb-2">Schedule Session</h3>
            <p className="text-sm text-text-muted">Create a new cooking session</p>
          </div>
        </div>

        <div className="card card-hover cursor-pointer" onClick={() => onNavigate('recipes')}>
          <div className="text-center">
            <Eye className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-text mb-2">My Recipes</h3>
            <p className="text-sm text-text-muted">Manage your recipe collection</p>
          </div>
        </div>

        <div className="card card-hover cursor-pointer">
          <div className="text-center">
            <BarChart3 className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-text mb-2">Analytics</h3>
            <p className="text-sm text-text-muted">View detailed performance metrics</p>
          </div>
        </div>
      </div>

      {/* Create Session Modal */}
      {showCreateModal && (
        <CreateSessionModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            // Refresh data in real app
          }}
        />
      )}
    </div>
  );
}