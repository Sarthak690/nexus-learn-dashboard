import { getCourses } from '@/lib/supabase';
import { CourseCard } from './CourseCard';
import { AlertCircle } from 'lucide-react';

export async function CoursesGrid() {
  let courses: Awaited<ReturnType<typeof getCourses>> | undefined;
  let error: string | null = null;

  try {
    courses = await getCourses();
  } catch (e) {
    error = e instanceof Error ? e.message : 'An unknown error occurred.';
  }

  if (error) {
    return (
      <section
        className="rounded-2xl p-6 flex flex-col items-center justify-center gap-3 min-h-48"
        style={{
          background: 'var(--bg-tile)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
        }}
      >
        <AlertCircle size={24} style={{ color: '#ef4444' }} />
        <p className="text-sm text-center" style={{ color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif' }}>
          Could not load courses. Check your Supabase connection.
        </p>
        <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'DM Sans, monospace' }}>
          {error}
        </p>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2
          className="text-base font-semibold"
          style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}
        >
          Active Courses
        </h2>
        <span
          className="text-xs px-2 py-0.5 rounded-full"
          style={{
            background: 'rgba(0,210,255,0.1)',
            color: 'var(--accent-cyan)',
            border: '1px solid rgba(0,210,255,0.2)',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          {courses?.length ?? 0} enrolled
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {courses && courses.length > 0 ? (
          courses.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))
        ) : (
          <p className="text-sm col-span-2" style={{ color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
            No courses found. Add some in your Supabase dashboard!
          </p>
        )}
      </div>
    </section>
  );
}
