'use client';
import { useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'https://smart-restaurant-api-one.vercel.app/api/v1';

export default function StatusCard() {
  const [state, setState] = useState<'checking' | 'online' | 'offline'>('checking');
  useEffect(() => {
    fetch(`${API}/health`).then((r) => (r.ok ? setState('online') : setState('offline'))).catch(() => setState('offline'));
  }, []);
  const color = state === 'online' ? 'text-brand-500' : state === 'offline' ? 'text-red-400' : 'text-gray-400';
  return (
    <div className="rounded-xl bg-charcoal-800 p-4 border border-charcoal-700">
      <div className="text-sm text-gray-400">API status</div>
      <div className={`text-lg font-medium ${color}`}>{state}</div>
    </div>
  );
}