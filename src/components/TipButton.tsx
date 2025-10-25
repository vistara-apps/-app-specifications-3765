import React, { useState } from 'react';
import { DollarSign, Heart } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface TipButtonProps {
  hostName: string;
  onTipSent: (amount: number) => void;
}

const quickTipAmounts = [0.5, 1, 2, 5];

export function TipButton({ hostName, onTipSent }: TipButtonProps) {
  const [showTipModal, setShowTipModal] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [isSending, setIsSending] = useState(false);
  const { createSession } = usePaymentContext();

  const handleQuickTip = async (amount: number) => {
    setIsSending(true);
    try {
      await createSession();
      onTipSent(amount);
      setShowTipModal(false);
    } catch (error) {
      console.error('Tip failed:', error);
    } finally {
      setIsSending(false);
    }
  };

  const handleCustomTip = async () => {
    const amount = parseFloat(customAmount);
    if (amount > 0) {
      await handleQuickTip(amount);
      setCustomAmount('');
    }
  };

  return (
    <>
      <button
        onClick={() => setShowTipModal(true)}
        className="btn-primary flex items-center space-x-2"
        disabled={isSending}
      >
        <Heart className="h-4 w-4" />
        <span>{isSending ? 'Sending...' : 'Tip Chef'}</span>
      </button>

      {/* Tip Modal */}
      {showTipModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal w-full max-w-sm">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-text mb-4">
                Send a tip to {hostName}
              </h3>

              {/* Quick Tip Amounts */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                {quickTipAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => handleQuickTip(amount)}
                    disabled={isSending}
                    className="btn-secondary flex items-center justify-center space-x-1 disabled:opacity-50"
                  >
                    <DollarSign className="h-4 w-4" />
                    <span>{amount}</span>
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-text mb-2">
                  Custom Amount
                </label>
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="0.00"
                      min="0.1"
                      step="0.1"
                      className="w-full pl-10 pr-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleCustomTip}
                    disabled={!customAmount || parseFloat(customAmount) <= 0 || isSending}
                    className="btn-primary disabled:opacity-50"
                  >
                    Send
                  </button>
                </div>
              </div>

              {/* Cancel Button */}
              <button
                onClick={() => setShowTipModal(false)}
                className="w-full btn-secondary"
                disabled={isSending}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}