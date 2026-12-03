import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  CalendarDays,
  Compass,
  Inbox,
  LayoutDashboard,
  MessagesSquare,
  Scale,
  Siren,
  Users,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Command centre',
    items: [
      {
        to: '/',
        label: 'Overview',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: 'Stakeholder intelligence',
    items: [
      {
        to: '/stakeholders',
        label: 'Stakeholder Map',
        icon: Users,
      },
      {
        to: '/strategy',
        label: 'Engagement Strategy',
        icon: Compass,
      },
      {
        to: '/justification',
        label: 'Project Justification',
        icon: Scale,
      },
    ],
  },
  {
    label: 'Engagement delivery',
    items: [
      {
        to: '/calendar',
        label: '12-Week Calendar',
        icon: CalendarDays,
      },
      {
        to: '/messages',
        label: 'Message Library',
        icon: MessagesSquare,
      },
      {
        to: '/feedback',
        label: 'Feedback Centre',
        icon: Inbox,
      },
      {
        to: '/escalation',
        label: 'Escalation Playbook',
        icon: Siren,
      },
    ],
  },
  {
    label: 'Live tracking',
    items: [
      {
        to: '/tracking',
        label: 'Engagement Tracking',
        icon: Activity,
      },
    ],
  },
];

export const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((group) => group.items);

export const labelForPath = (pathname: string): string =>
  ALL_NAV_ITEMS.find((item) => item.to === pathname)?.label ?? 'Page not found';
