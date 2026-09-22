import { COURSES } from '@/constants/courses';
import Link from 'next/link';

export default function CourseGrid() {
  return (
    <section id="courses" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-12 text-center md:text-left">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-brand-navy mb-4">
            Available Programs
          </h2>
          <p className="text-brand-navy/70 text-lg max-w-2xl">
            Intensive, project-based learning. Pick your track and start building.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COURSES.map((course) => (
            <div 
              key={course.id} 
              className="border border-zinc-200 rounded-xl p-8 hover:border-academy-blue hover:shadow-2xl hover:shadow-academy-blue/10 transition-all duration-300 flex flex-col h-full bg-brand-ice/30"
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
                <div className="flex flex-wrap gap-2 pt-2">
                  {course.tags.map(tag => (
                    <span key={tag} className="bg-white border border-zinc-200 text-zinc-600 text-xs font-bold px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link 
                href={`/enroll/${course.id}`}
                className="w-full text-center bg-brand-navy text-white py-3 rounded-md font-bold text-sm tracking-wide hover:bg-academy-blue transition-colors mt-auto"
              >
                ENROLL NOW
              </Link>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}