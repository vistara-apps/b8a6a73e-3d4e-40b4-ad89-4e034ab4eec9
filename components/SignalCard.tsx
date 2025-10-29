import { CheckIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { format } from 'date-fns';

interface SignalCardProps {
  signal: {
    id: string;
    asset: string;
    type: 'buy' | 'sell';
    entryPrice: number;
    targetPrice: number;
    stopLoss: number;
    timestamp: number;
    provider: {
      name: string;
      accuracy: number;
    };
    price: string;
  };
  onPurchase: () => void;
}

export function SignalCard({ signal, onPurchase }: SignalCardProps) {
  const profit = ((signal.targetPrice - signal.entryPrice) / signal.entryPrice) * 100;
  const loss = ((signal.stopLoss - signal.entryPrice) / signal.entryPrice) * 100;

  return (
    <div className="bg-surface rounded-lg p-6 space-y-4 border border-gray-800">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{signal.asset}</h3>
          <p className="text-sm text-gray-400">
            by {signal.provider.name} • {signal.provider.accuracy}% accuracy
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm ${
          signal.type === 'buy' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'
        }`}>
          {signal.type.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-gray-400">Entry</p>
          <p className="font-medium">${signal.entryPrice}</p>
        </div>
        <div>
          <p className="text-gray-400">Target</p>
          <p className="text-green-400 font-medium">
            ${signal.targetPrice}
            <span className="text-xs ml-1">({profit.toFixed(2)}%)</span>
          </p>
        </div>
        <div>
          <p className="text-gray-400">Stop Loss</p>
          <p className="text-red-400 font-medium">
            ${signal.stopLoss}
            <span className="text-xs ml-1">({loss.toFixed(2)}%)</span>
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center pt-2">
        <span className="text-sm text-gray-400">
          {format(signal.timestamp, 'MMM d, HH:mm')}
        </span>
        <button
          onClick={onPurchase}
          className="bg-accent hover:bg-accent/90 text-black font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Unlock for {signal.price} USD1
        </button>
      </div>
    </div>
  );
}
