import { Outlet } from '@tanstack/react-router';

export default function FloralLayout() {
  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background pattern */}
      <div 
        className="fixed inset-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/generated/tulips-pattern.dim_1024x1024.png)',
          backgroundSize: '512px 512px',
          backgroundRepeat: 'repeat',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <Outlet />
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-sm text-muted-foreground border-t border-border/50 mt-12">
        <p>
          Built with <span className="text-rose-500 dark:text-rose-400">♥</span> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'birthday-wish-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors underline decoration-rose-300 dark:decoration-rose-700"
          >
            caffeine.ai
          </a>
        </p>
        <p className="text-xs mt-1">© {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
