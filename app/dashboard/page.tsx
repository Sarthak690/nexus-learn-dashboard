import { Suspense } from 'react';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { HeroTile } from '@/components/tiles/HeroTile';
import { ActivityTile } from '@/components/tiles/ActivityTile';
import { CoursesGrid } from '@/components/tiles/CoursesGrid';
import { CoursesSkeleton } from '@/components/tiles/CoursesSkeleton';
import { StatsRow } from '@/components/tiles/StatsRow';
import { BentoGrid } from '@/components/ui/BentoGrid';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg-base)' }}>
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 p-4 md:p-6 lg:p-8 pb-24 md:pb-8">
        <BentoGrid>
          {/* Hero Tile — full width */}
          <div className="col-span-12">
            <HeroTile />
          </div>

          {/* Stats Row */}
          <div className="col-span-12">
            <StatsRow />
          </div>

          {/* Courses — fetched from Supabase via RSC */}
          <div className="col-span-12 lg:col-span-7">
            <Suspense fallback={<CoursesSkeleton />}>
              <CoursesGrid />
            </Suspense>
          </div>

          {/* Activity Tile */}
          <div className="col-span-12 lg:col-span-5">
            <ActivityTile />
          </div>
        </BentoGrid>
      </main>
    </div>
  );
}
