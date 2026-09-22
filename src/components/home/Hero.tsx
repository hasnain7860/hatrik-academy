import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-brand-ice pt-32 pb-20 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <div className="inline-block py-1.5 px-4 mb-6 rounded-full bg-academy-blue/10 text-academy-blue font-bold tracking-widest uppercase text-xs border border-academy-blue/20">
          Learn from Operators, Not Just Tutors
        </div>
        
        <h1 className="font-heading text-5xl md:text-7xl font-extrabold text-brand-navy mb-6 tracking-tight leading-tight max-w-4xl mx-auto">
          Master Real-World <br className="hidden md:block" />
          <span className="text-academy-blue">Tech & Design.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-brand-navy/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          Saste copy-paste courses se bahar aayen. Hum wo production-ready skills sikhate hain jo actual B2B market mein clients aur employers demand karte hain.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="#courses" 
            className="bg-academy-blue text-white px-8 py-4 rounded-md font-bold text-sm tracking-wide shadow-lg hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            EXPLORE COURSES
          </Link>
          <Link 
            href="https://hatrik-ventures.vercel.app/" 
            target="_blank"
            className="bg-white border-2 border-zinc-200 text-brand-navy px-8 py-4 rounded-md font-bold text-sm tracking-wide hover:border-brand-navy transition-all"
          >
            OUR VENTURE STUDIO
          </Link>
        </div>

      </div>
    </section>
  );
}