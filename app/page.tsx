'use client';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { SignalCard } from '@/components/SignalCard';
import { useB402Payment } from '@/hooks/useB402Payment';
import { useState } from 'react';

const MOCK_SIGNALS = [
  {
    id: '1',
    asset: 'BTC/USDT',
    type: 'buy' as const,
    entryPrice: 52000,
    targetPrice: 54000,
    stopLoss: 51000,
    timestamp: Date.now(),
    provider: {
      name: 'CryptoWhale',
      accuracy: 87,
    },
    price: '0.001'
  },
  {
    id: '2',
    asset: 'ETH/USDT',
    type: 'sell' as const,
    entryPrice: 3200,
    targetPrice: 3000,
    stopLoss: 3300,
    timestamp: Date.now() - 3600000,
    provider: {
      name: 'TradingPro',
      accuracy: 92,
    },
    price: '0.001'
  }
];

export default function Home() {
  const { pay } = useB402Payment();
  const [purchasedSignals, setPurchasedSignals] = useState<string[]>([]);

  const handlePurchaseSignal = async (signalId: string, price: string) => {
    try {
      await pay({
        amount: price,
        recipientAddress: "0xa23beff60ad1b91f35e91476475f9e3eba0897d7"
      });
      setPurchasedSignals(prev => [...prev, signalId]);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">SignalSpark</h1>
            <p className="text-gray-400">
              Discover trusted trading signals with on-chain reputation
            </p>
          </div>
          <ConnectButton />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_SIGNALS.map(signal => (
            <SignalCard
              key={signal.id}
              signal={signal}
              onPurchase={() => handlePurchaseSignal(signal.id, signal.price)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
