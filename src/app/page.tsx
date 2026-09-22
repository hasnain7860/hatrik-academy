import Hero from '@/components/home/Hero';
import CourseGrid from '@/components/home/CourseGrid';
import AcademyFAQ from '@/components/home/AcademyFAQ';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <CourseGrid />
      <AcademyFAQ />
    </main>
  );
}