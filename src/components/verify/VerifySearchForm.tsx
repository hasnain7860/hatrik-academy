'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

function extractCertId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  const match = trimmed.match(/\/verify\/([^/?#]+)/i);
  if (match && match[1]) {
    try { return decodeURIComponent(match[1]).trim().toUpperCase(); }
    catch { return match[1].trim().toUpperCase(); }
  }
  return trimmed.toUpperCase();
}

export default function VerifySearchForm({ initialValue = '' }: { initialValue?: string }) {
  const [certId, setCertId] = useState(initialValue);
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = extractCertId(certId);
    if (!cleaned) return;
    router.push(`/verify/${encodeURIComponent(cleaned)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={certId}
          onChange={(e) => setCertId(e.target.value)}
          placeholder="Enter Certificate ID (e.g. HA-GD-2026-001)"
          aria-label="Certificate ID"
          className="flex-1 px-4 py-3.5 rounded-lg bg-white border border-zinc-300 text-brand-navy font-mono text-sm placeholder:font-sans placeholder:text-zinc-400 focus:outline-none focus:border-academy-blue focus:ring-2 focus:ring-academy-blue/20"
        />
        <button
          type="submit"
          className="bg-academy-blue text-white px-7 py-3.5 rounded-lg font-bold text-sm tracking-wide hover:bg-blue-700 transition-colors cursor-pointer shrink-0"
        >
          VERIFY NOW
        </button>
      </div>
    </form>
  );
}
