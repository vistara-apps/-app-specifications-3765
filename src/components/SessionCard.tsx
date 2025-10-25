import React from 'react';
import { Clock, Users, DollarSign, Play, Calendar } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface Session {
  id: string;
  title: string;
  hostName: string;
  hostAvatar: string;
  scheduledTime: string;
  duration: number;
  price: number;
  attendees: number;
  maxAttendees: number;
  status: 'upcoming' | 'live' | 'ended';
  dishImage: string;
}

interface SessionCardProps {
  session: Session;
  onJoin: () => void;
}

export function SessionCard({ session, onJoin }: SessionCardProps) {
  const { createSession } = usePaymentContext();
  const [isJoining, setIsJoining] = React.useState(false);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getStatusDisplay = () => {
    switch (session.status) {
      case 'live':
        return (
          <div className="flex items-center space-x-1 text-live text-xs font-medium">
            <div className="w-2 h-2 bg-live rounded-full animate-pulse-live"></div>
            <span>LIVE</span>
          </div>
        );
      case 'upcoming':
        return (
          <div className="flex items-center space-x-1 text-text-muted text-xs">
            <Calendar className="h-3 w-3" />
            <span>{formatTime(session.scheduledTime)}</span>
          </div>
        );
      case 'ended':
        return (
          <div className="text-text-muted text-xs">Ended</div>
        );
    }
  };

  const handleJoin = async () => {
    if (session.status === 'live') {
      onJoin();
      return;
    }

    setIsJoining(true);
    try {
      await createSession();
      onJoin();
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsJoining(false);
    }
  };

  const getButtonText = () => {
    if (isJoining) return 'Processing...';
    if (session.status === 'live') return 'Join Live';
    if (session.status === 'upcoming') return `RSVP $${session.price}`;
    return 'View Recording';
  };

  const isButtonDisabled = () => {
    return isJoining || (session.status === 'upcoming' && session.attendees >= session.maxAttendees);
  };

  return (
    <div className="card card-hover overflow-hidden">
      {/* Dish Image */}
      <div className="relative h-48 mb-4 -m-4 mb-4">
        <img
          src={session.dishImage}
          alt={session.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          {getStatusDisplay()}
        </div>
        <div className="absolute top-3 right-3 bg-surface-glass backdrop-blur-sm px-2 py-1 rounded-md text-xs font-medium text-text">
          ${session.price}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-text line-clamp-2">{session.title}</h3>
        
        {/* Host Info */}
        <div className="flex items-center space-x-3">
          <img
            src={session.hostAvatar}
            alt={session.hostName}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="text-sm text-text-muted">{session.hostName}</span>
        </div>

        {/* Session Details */}
        <div className="flex items-center justify-between text-sm text-text-muted">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{session.duration}min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{session.attendees}/{session.maxAttendees}</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleJoin}
          disabled={isButtonDisabled()}
          className={`w-full py-2 px-4 rounded-md font-medium transition-all duration-150 flex items-center justify-center space-x-2 ${
            session.status === 'live'
              ? 'bg-live hover:bg-red-600 text-white shadow-button'
              : session.status === 'upcoming'
              ? 'btn-primary'
              : 'btn-secondary'
          } ${isButtonDisabled() ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {session.status === 'live' && <Play className="h-4 w-4" />}
          {session.status === 'upcoming' && <DollarSign className="h-4 w-4" />}
          <span>{getButtonText()}</span>
        </button>
      </div>
    </div>
  );
}