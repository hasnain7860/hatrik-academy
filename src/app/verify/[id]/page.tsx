import type { Metadata } from 'next';
import Link from 'next/link';
import certData from '@/data/certificates.json';
import VerifySearchForm from '@/components/verify/VerifySearchForm';

type Props = { params: Promise<{ id: string }> };

function normalizeCertId(rawId: string): string {
  let decoded = rawId;
  try { decoded = decodeURIComponent(rawId); } catch {}
  const trimmed = decoded.trim();
  const match = trimmed.match(/\/verify\/([^/?#]+)/i);
  return (match && match[1] ? match[1] : trimmed).trim().toUpperCase();
}

function findCertificate(rawId: string) {
  const normalized = normalizeCertId(rawId);
  return certData.certificates.find((c) => c.id.toUpperCase() === normalized);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const cert = findCertificate(id);
  if (!cert) return { title: 'Certificate Not Found' };
  return {
    title: `${cert.name} — Verified Certificate (${cert.id})`,
    description: `${cert.name} successfully completed ${cert.courseTitle} (${cert.courseSubtitle}) at Hatrik Academy.`,
  };
}

export default async function VerifyDetailPage({ params }: Props) {
  const { id } = await params;
  const cleanId = normalizeCertId(id);
  const cert = findCertificate(cleanId);
  const { organization, defaults } = certData;

  if (!cert) {
    return (
      <main className="min-h-[calc(100vh-5rem)] bg-brand-ice py-20 px-6">
        <div className="max-w-2xl mx-auto bg-white border border-zinc-200 rounded-2xl shadow-sm p-8 md:p-12 text-center">
          <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-600 text-2xl font-bold">!</div>
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-brand-navy mb-3">Certificate Not Found</h1>
          <p className="text-brand-navy/70 mb-8 leading-relaxed">
            No matching record was found for ID{' '}
            <span className="font-mono font-bold text-brand-navy bg-zinc-100 px-2 py-0.5 rounded">{cleanId}</span>.
          </p>
          <VerifySearchForm initialValue={cleanId} />
          <div className="mt-6">
            <Link href="/verify" className="text-sm font-semibold text-academy-blue hover:underline">&larr; Back to Verification Registry</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-brand-ice py-16 px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">✓</span>
            <div>
              <div className="text-sm font-extrabold text-emerald-900 uppercase tracking-wide">Verified Authentic Credential</div>
              <div className="text-xs text-emerald-800/80">Confirmed in the official {organization.academyName} registry</div>
            </div>
          </div>
          <span className="font-mono text-xs font-bold bg-white text-brand-navy border border-emerald-200 px-3 py-1.5 rounded-md self-start sm:self-auto">{cert.id}</span>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-brand-navy px-8 py-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-4 border-brand-gold">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white">HATRIK</span>
                <span className="font-bold text-xl tracking-tight text-brand-gold">Academy</span>
              </div>
              <div className="text-xs uppercase tracking-widest text-brand-ice/70 mt-1">A Project of {organization.parentCompany}</div>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-[11px] uppercase tracking-widest text-brand-gold font-bold">Certificate of Completion</div>
              <div className="text-xs text-brand-ice/80 mt-0.5">Issued: {cert.issueDate || defaults.issueDate}</div>
            </div>
          </div>

          <div className="p-8 md:p-10">
            <div className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Awarded To</div>
            <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-brand-navy mb-6">{cert.name}</h1>

            <div className="p-5 rounded-xl bg-brand-ice/60 border border-zinc-200/80 mb-8">
              <div className="text-xs font-bold uppercase tracking-widest text-academy-blue mb-1">Completed Program</div>
              <div className="text-xl font-extrabold text-brand-navy">{cert.courseTitle || defaults.courseTitle}</div>
              <div className="text-sm font-semibold text-brand-navy/80 mt-0.5 mb-3">{cert.courseSubtitle || defaults.courseSubtitle}</div>
              <p className="text-sm text-brand-navy/75 leading-relaxed">{defaults.description}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-8 border-b border-zinc-200">
              <div><div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Duration</div><div className="text-sm font-bold text-brand-navy mt-1">{cert.duration || defaults.duration}</div></div>
              <div><div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Commenced</div><div className="text-sm font-bold text-brand-navy mt-1">{cert.startDate || defaults.startDate}</div></div>
              <div><div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Issued On</div><div className="text-sm font-bold text-brand-navy mt-1">{cert.issueDate || defaults.issueDate}</div></div>
              <div><div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Mode</div><div className="text-sm font-bold text-brand-navy mt-1">{cert.mode || defaults.mode}</div></div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Authorized Signatory</div>
                <div className="text-base font-extrabold text-brand-navy mt-0.5">{organization.ceoName}</div>
                <div className="text-xs text-zinc-600">{organization.ceoTitle}</div>
              </div>
              <div className="text-xs text-zinc-500 max-w-xs sm:text-right">
                Skill completion certificate issued by {organization.academyName} ({organization.parentCompany}).
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 text-center">
          <div className="text-sm font-bold text-brand-navy mb-4">Verify Another Certificate</div>
          <VerifySearchForm />
        </div>
      </div>
    </main>
  );
}
