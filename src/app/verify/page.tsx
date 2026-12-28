import type { Metadata } from 'next';
import VerifySearchForm from '@/components/verify/VerifySearchForm';

export const metadata: Metadata = {
  title: 'Verify Certificate',
  description: 'Verify the authenticity of official Hatrik Academy course completion certificates issued under Hatrik Ventures.',
};

export default function VerifyPage() {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-brand-ice py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white border border-zinc-200 rounded-2xl shadow-sm p-8 md:p-12 text-center">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 mb-6 rounded-full bg-academy-blue/10 text-academy-blue font-bold tracking-widest uppercase text-xs border border-academy-blue/20">
            Official Credential Registry
          </div>

          <h1 className="font-heading text-3xl md:text-5xl font-extrabold text-brand-navy tracking-tight mb-4">
            Verify a Certificate
          </h1>

          <p className="text-brand-navy/70 text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            Enter the unique Credential ID printed on the certificate or scan the QR code to confirm its authenticity.
          </p>

          <VerifySearchForm />

          <div className="mt-10 pt-6 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="p-4 rounded-xl bg-brand-ice/60 border border-zinc-200/70">
              <div className="text-xs font-bold uppercase tracking-wider text-academy-blue mb-1">Format</div>
              <div className="text-sm font-mono font-semibold text-brand-navy">HA-GD-2026-001</div>
            </div>
            <div className="p-4 rounded-xl bg-brand-ice/60 border border-zinc-200/70">
              <div className="text-xs font-bold uppercase tracking-wider text-academy-blue mb-1">Issued By</div>
              <div className="text-sm font-semibold text-brand-navy">Hatrik Academy</div>
            </div>
            <div className="p-4 rounded-xl bg-brand-ice/60 border border-zinc-200/70">
              <div className="text-xs font-bold uppercase tracking-wider text-academy-blue mb-1">Parent Venture</div>
              <div className="text-sm font-semibold text-brand-navy">Hatrik Ventures</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
