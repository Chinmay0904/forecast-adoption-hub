import { Link, useLocation } from 'react-router-dom';
import { CalendarDays, Menu, Plus } from 'lucide-react';
import { Badge } from '../common/Badge';
import { buttonClasses } from '../common/Button';
import { labelForPath } from './navigation';
import { PROJECT } from '../../data/project';

export function Header({ onOpenMobile }: { onOpenMobile: () => void }) {
  const location = useLocation();
  const current = labelForPath(location.pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenMobile}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted hover:bg-slate-50 hover:text-ink lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" aria-hidden />
        </button>

        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-muted">
            <Link to="/" className="hover:text-ink">
              Forecast Adoption Hub
            </Link>
            <span className="text-slate-300">/</span>
            <span className="truncate font-medium text-ink">{current}</span>
          </nav>
          <p className="mt-0.5 hidden truncate text-xs text-muted sm:block">
            {PROJECT.client} · {PROJECT.programme}
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-[11px] font-medium text-slate-600 sm:inline-flex">
            <CalendarDays className="h-3.5 w-3.5 text-slate-400" aria-hidden />
            Week {PROJECT.currentWeek} of {PROJECT.durationWeeks}
          </span>
          <Badge tone="outline" className="hidden md:inline-flex">
            {PROJECT.status}
          </Badge>
          <Link to="/tracking" className={buttonClasses('primary', 'sm')}>
            <Plus className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">Log assessment</span>
            <span className="sm:hidden">Log</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
