import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';
import { buttonClasses } from '../components/common/Button';
import { Card } from '../components/common/Card';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-12">
      <Card className="text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-brand-100 bg-brand-50 text-brand-600">
          <Compass className="h-6 w-6" aria-hidden />
        </span>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-brand-600">
          404 · Unknown route
        </p>
        <h1 className="mt-1 text-xl font-semibold text-ink">This page is not part of the hub</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
          The link may be out of date, or the route was typed incorrectly. Every page is reachable from
          the sidebar.
        </p>
        <Link to="/" className={`${buttonClasses('primary', 'md')} mt-5`}>
          <Home className="h-4 w-4" aria-hidden />
          Back to overview
        </Link>
      </Card>
    </div>
  );
}
