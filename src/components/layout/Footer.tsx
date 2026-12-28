import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-navy pt-16 pb-8 border-t border-brand-tone text-brand-ice/70">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-1 mb-4">
              <span className="font-extrabold text-2xl tracking-tight text-white">HATRIK</span>
              <span className="font-bold text-2xl tracking-tight text-brand-gold">Academy</span>
            </Link>
            <p className="text-sm font-medium leading-relaxed max-w-xs">
              Master production-ready skills with real operators. From Next.js architecture to premium brand design.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-widest text-sm">Programs</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/#courses" className="hover:text-brand-gold transition-colors">Web Development</Link></li>
              <li><Link href="/#courses" className="hover:text-brand-gold transition-colors">Graphics & Branding</Link></li>
              <li><Link href="/verify" className="hover:text-brand-gold transition-colors">Verify Certificate</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-widest text-sm">Hatrik Ecosystem</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">Why Us?</Link></li>
              <li>
                <a href="https://hatrik-ventures.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-academy-blue hover:text-blue-400 font-bold transition-colors">
                  Hatrik Ventures (B2B Studio)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-brand-tone/50 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Hatrik Academy. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
