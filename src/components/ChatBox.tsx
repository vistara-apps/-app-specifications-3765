import React, { useState, useEffect, useRef } from 'react';
import { Send, Users } from 'lucide-react';

interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  isHost?: boolean;
}

interface ChatBoxProps {
  sessionId: string;
}

const mockMessages: ChatMessage[] = [
  {
    id: '1',
    username: 'FoodieAlex',
    message: 'This looks amazing! What type of pasta do you recommend?',
    timestamp: new Date(Date.now() - 120000),
  },
  {
    id: '2',
    username: 'Chef Maria',
    message: 'I always use fresh spaghetti, but dried works great too!',
    timestamp: new Date(Date.now() - 90000),
    isHost: true,
  },
  {
    id: '3',
    username: 'CookingMom',
    message: 'My kids are going to love this recipe 👨‍🍳',
    timestamp: new Date(Date.now() - 60000),
  },
  {
    id: '4',
    username: 'PastaLover',
    message: 'The guanciale is rendering perfectly!',
    timestamp: new Date(Date.now() - 30000),
  },
];

export function ChatBox({ sessionId }: ChatBoxProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Simulate new messages
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newMsg: ChatMessage = {
          id: Date.now().toString(),
          username: `User${Math.floor(Math.random() * 1000)}`,
          message: [
            'This is so helpful!',
            'Can you show that technique again?',
            'Perfect timing, I was just about to cook this',
            'Great tip about the pepper!',
            'Amazing carbonara technique 🍝',
          ][Math.floor(Math.random() * 5)],
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, newMsg]);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      username: 'You',
      message: newMessage.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="card h-96 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <h3 className="font-semibold text-text">Live Chat</h3>
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-accent' : 'bg-error'}`}></div>
          <span className="text-xs text-text-muted">
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-3 space-y-3">
        {messages.map((message) => (
          <div key={message.id} className="group">
            <div className="flex items-start space-x-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`text-xs font-medium ${
                    message.isHost ? 'text-primary' : 'text-text'
                  }`}>
                    {message.username}
                    {message.isHost && ' (Host)'}
                  </span>
                  <span className="text-xs text-text-muted">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
                <p className="text-sm text-text break-words">
                  {message.message}
                </p>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="pt-3 border-t border-border">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            maxLength={200}
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="p-2 bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-md transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}