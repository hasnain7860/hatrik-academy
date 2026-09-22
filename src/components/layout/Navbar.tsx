import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-zinc-200 z-50 h-20 flex items-center transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
          <span className="font-extrabold text-2xl tracking-tight text-brand-navy">HATRIK</span>
          <span className="font-bold text-2xl tracking-tight text-academy-blue">Academy</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/courses" className="text-brand-navy font-bold text-sm hover:text-academy-blue transition-colors">
            ALL COURSES
          </Link>
          <Link href="/about" className="text-brand-navy font-bold text-sm hover:text-academy-blue transition-colors">
            WHY US
          </Link>
          <Link href="https://hatrik-ventures.vercel.app/" target="_blank" className="text-zinc-500 font-medium text-sm hover:text-brand-navy transition-colors flex items-center gap-1">
            Venture Studio 
            <span className="text-xs">&rarr;</span>
          </Link>
        </nav>

        {/* Mobile menu button (Simplified for now) */}
        <button className="md:hidden text-brand-navy font-bold">
          MENU
        </button>

      </div>
    </header>
  );
}