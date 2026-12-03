import { NavLink } from 'react-router-dom';
import {
  ChevronsLeft,
  ChevronsRight,
  TrendingUp,
  X,
} from 'lucide-react';
import { NAV_GROUPS } from './navigation';
import { cn } from '../../utils/cn';
import { PROJECT } from '../../data/project';
import { ProgressBar } from '../common/Card';
import { Badge } from '../common/Badge';

export function Sidebar({
  collapsed,
  onToggleCollapsed,
  mobileOpen,
  onCloseMobile,
  outstandingInterventions,
}: {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  outstandingInterventions: number;
}) {
  return (
    <>
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden
        />
      ) : null}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-line bg-white transition-all duration-200',
          collapsed ? 'lg:w-[76px]' : 'lg:w-[264px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
        aria-label="Main navigation"
      >
        <div
          className={cn(
            'flex h-16 items-center gap-2.5 border-b border-line px-4',
            collapsed && 'lg:justify-center lg:px-2',
          )}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white shadow-sm">
            <TrendingUp className="h-5 w-5" aria-hidden />
          </span>
          <div className={cn('min-w-0', collapsed && 'lg:hidden')}>
            <p className="truncate text-sm font-semibold leading-5 text-ink">Forecast Adoption Hub</p>
            <p className="truncate text-[11px] leading-4 text-muted">Coimbatore Textiles</p>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-slate-50 hover:text-ink lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mb-5">
              <p
                className={cn(
                  'mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-[0.09em] text-slate-400',
                  collapsed && 'lg:hidden',
                )}
              >
                {group.label}
              </p>
              <ul className="space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onCloseMobile}
                      title={collapsed ? item.label : undefined}
                      className={({ isActive }) =>
                        cn(
                          'group relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors',
                          isActive
                            ? 'bg-brand-50 text-brand-700'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-ink',
                          collapsed && 'lg:justify-center lg:px-0',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive ? (
                            <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand-600" />
                          ) : null}
                          <item.icon
                            className={cn(
                              'h-4 w-4 shrink-0',
                              isActive ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600',
                            )}
                            aria-hidden
                          />
                          <span className={cn('truncate', collapsed && 'lg:hidden')}>
                            {item.label}
                          </span>
                          {item.to === '/tracking' && outstandingInterventions > 0 ? (
                            <span
                              className={cn(
                                'ml-auto rounded-full bg-warn-50 px-1.5 py-0.5 text-[10px] font-semibold text-warn-700',
                                collapsed && 'lg:hidden',
                              )}
                            >
                              {outstandingInterventions}
                            </span>
                          ) : null}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className={cn('border-t border-line p-3', collapsed && 'lg:px-2')}>
          <div
            className={cn(
              'rounded-lg border border-line bg-canvas p-3',
              collapsed && 'lg:hidden',
            )}
          >
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold text-ink">Week {PROJECT.currentWeek} of 12</p>
              <Badge tone="brand">Demo</Badge>
            </div>
            <ProgressBar
              value={PROJECT.currentWeek}
              max={PROJECT.durationWeeks}
              className="mt-2"
            />
            <p className="mt-2 text-[10px] leading-4 text-muted">
              Illustrative planning data. Changes stay in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleCollapsed}
            className={cn(
              'mt-2 hidden w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-muted hover:bg-slate-50 hover:text-ink lg:flex',
              collapsed && 'lg:justify-center',
            )}
          >
            {collapsed ? (
              <ChevronsRight className="h-4 w-4" aria-hidden />
            ) : (
              <ChevronsLeft className="h-4 w-4" aria-hidden />
            )}
            <span className={cn(collapsed && 'lg:hidden')}>Collapse sidebar</span>
          </button>
        </div>
      </aside>
    </>
  );
}
