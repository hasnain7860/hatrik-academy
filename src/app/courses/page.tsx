import { COURSES } from '@/constants/courses';
import Link from 'next/link';

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-brand-ice pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-brand-navy mb-4">
            Our Full Curriculum
          </h1>
          <p className="text-lg text-brand-navy/70 max-w-2xl mx-auto">
            Choose your track. Every program is designed to take you from a beginner to a production-ready operator.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COURSES.map((course) => (
            <div 
              key={course.id} 
              className="bg-white border border-zinc-200 rounded-xl p-8 hover:border-academy-blue hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                  course.status === 'Enrollment Open' 
                    ? 'bg-green-100 text-green-700 border border-green-200' 
                    : 'bg-orange-100 text-orange-700 border border-orange-200'
                }`}>
                  {course.status}
                </span>
                <span className="font-bold text-brand-navy text-xl">
                  {course.price}
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold text-brand-navy mb-3">
                {course.title}
              </h3>
              
              <p className="text-brand-navy/70 mb-6 flex-grow leading-relaxed">
                {course.description}
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-sm text-brand-navy/80 font-medium">
                  <span className="w-24 text-zinc-500 uppercase text-xs tracking-wider">Instructor:</span> 
                  {course.instructor}
                </div>
                <div className="flex items-center text-sm text-brand-navy/80 font-medium">
                  <span className="w-24 text-zinc-500 uppercase text-xs tracking-wider">Duration:</span> 
                  {course.duration}
                </div>
              </div>

              <Link 
                href={`/enroll/${course.id}`}
                className="w-full text-center bg-brand-navy text-white py-3 rounded-md font-bold text-sm tracking-wide hover:bg-academy-blue transition-colors mt-auto"
              >
                VIEW & ENROLL
              </Link>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}