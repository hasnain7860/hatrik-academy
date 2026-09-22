import { COURSES } from '@/constants/courses';
import { notFound } from 'next/navigation';
import Link from 'next/link';

// Next.js 15+ syntax: params is a Promise now
export default async function EnrollPage({ params }: { params: Promise<{ courseId: string }> }) {
  // Await the params to unwrap them
  const resolvedParams = await params;
  const course = COURSES.find((c) => c.id === resolvedParams.courseId);
  
  if (!course) {
    notFound();
  }

  // Get the endpoint from the .env.local file
  const formEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";

  return (
    <main className="min-h-screen bg-brand-ice pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        
        <Link href="/#courses" className="text-brand-navy/60 hover:text-academy-blue font-bold text-sm tracking-wide mb-8 inline-block transition-colors">
          &larr; BACK TO COURSES
        </Link>

        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-zinc-200">
          <div className="bg-brand-navy p-8 text-white">
            <div className="inline-block py-1 px-3 mb-4 rounded-full bg-brand-tone text-brand-gold font-bold uppercase text-xs tracking-widest">
              Application Form
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-extrabold mb-2">
              {course.title}
            </h1>
            <p className="text-brand-ice/80 font-medium text-lg">
              Fee: {course.price} | Duration: {course.duration}
            </p>
          </div>

          <div className="p-8 md:p-10">
            {/* Form Action dynamically uses the env variable */}
            <form 
              action={formEndpoint} 
              method="POST" 
              className="space-y-6"
            >
              <input type="hidden" name="Course Applied" value={course.title} />

              <div className="space-y-2">
                <label className="font-bold text-sm tracking-widest uppercase text-brand-navy">Full Name</label>
                <input type="text" name="Full Name" required className="w-full bg-brand-ice/50 border border-zinc-300 rounded-md p-4 text-brand-navy focus:outline-none focus:border-academy-blue focus:bg-white transition-colors" placeholder="Ali Khan" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-bold text-sm tracking-widest uppercase text-brand-navy">WhatsApp Number</label>
                  <input type="tel" name="WhatsApp Number" required className="w-full bg-brand-ice/50 border border-zinc-300 rounded-md p-4 text-brand-navy focus:outline-none focus:border-academy-blue focus:bg-white transition-colors" placeholder="0300 1234567" />
                </div>
                <div className="space-y-2">
                  <label className="font-bold text-sm tracking-widest uppercase text-brand-navy">Email Address</label>
                  <input type="email" name="Email" required className="w-full bg-brand-ice/50 border border-zinc-300 rounded-md p-4 text-brand-navy focus:outline-none focus:border-academy-blue focus:bg-white transition-colors" placeholder="ali@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-bold text-sm tracking-widest uppercase text-brand-navy">Why do you want to join this course?</label>
                <textarea name="Motivation" rows={3} required className="w-full bg-brand-ice/50 border border-zinc-300 rounded-md p-4 text-brand-navy focus:outline-none focus:border-academy-blue focus:bg-white transition-colors resize-none" placeholder="Briefly explain your goal..."></textarea>
              </div>

              <button type="submit" className="w-full bg-academy-blue text-white py-4 rounded-md font-bold text-sm tracking-widest shadow-md hover:bg-blue-700 hover:shadow-lg transition-all">
                SUBMIT APPLICATION
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}