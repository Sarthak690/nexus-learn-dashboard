export default function DashboardLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center" style={{ background: 'var(--bg-base)' }}>
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: 'var(--accent-cyan)', borderTopColor: 'transparent' }}
        />
        <p style={{ color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.875rem' }}>
          Loading dashboard…
        </p>
      </div>
    </div>
  );
}
