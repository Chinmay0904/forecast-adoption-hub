import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Info } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useEngagement } from '../../store/engagementStore';
import { interventionIsOutstanding } from '../../utils/interventions';
import { cn } from '../../utils/cn';

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { data } = useEngagement();
  const outstanding = data.interventions.filter(interventionIsOutstanding).length;

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed((value) => !value)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        outstandingInterventions={outstanding}
      />
      <div
        className={cn(
          'flex min-h-screen flex-col transition-[padding] duration-200',
          collapsed ? 'lg:pl-[76px]' : 'lg:pl-[264px]',
        )}
      >
        <Header onOpenMobile={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
        <footer className="border-t border-line bg-white">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-4 py-5 text-[11px] leading-5 text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <span className="inline-flex items-start gap-1.5">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
              Illustrative demonstration data. Not connected to company systems, forecasting models or
              HR records.
            </span>
            <span>Local browser storage only · Forecast Adoption Hub</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
