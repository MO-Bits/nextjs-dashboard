'use client';
import {
  Bars3Icon,
  XMarkIcon,
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
  BuildingOfficeIcon as HomBuildingOfficeIconeIcon,
  CalendarDaysIcon,
  ArrowRightCircleIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { useState } from 'react';

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'Home', href: '/dashboard', icon: HomeIcon },
  {
    name: 'Invoices',
    href: '/dashboard/invoices',
    icon: DocumentDuplicateIcon,
  },
  { name: 'Customers', href: '/dashboard/customers', icon: UserGroupIcon },
  { name: 'Reports', href: '/dashboard/reports', icon: DocumentDuplicateIcon },
  { name: 'Rooms', href: '/dashboard/rooms', icon: HomBuildingOfficeIconeIcon },
  { name: 'Bookings', href: '/dashboard/bookings', icon: CalendarDaysIcon },
  { name: 'Guests', href: '/dashboard/guests', icon: UserGroupIcon },
  
  { name: 'Check-In/Out', href: '/dashboard/check-in', icon: ArrowRightCircleIcon }, 
  { name: 'Payments', href: '/dashboard/payments', icon: CurrencyDollarIcon }, 
];
export default function NavLinks({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ================= MOBILE TOP BAR ================= */}
      <div className="flex justify-end lg:hidden">
        <button
          onClick={() => setOpen(true)}
          className="rounded-md p-2 hover:bg-gray-100"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>

      {/* ================= MOBILE DRAWER ================= */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={clsx(
          'fixed right-0 top-0 z-50 h-full w-72 bg-white shadow-xl transition-transform duration-300 lg:hidden',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b p-4">
          <span className="font-semibold">Menu</span>

          <button onClick={() => setOpen(false)}>
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile Nav */}
        <div className="h-[calc(100%-60px)] overflow-y-auto p-3">
          <nav className="flex flex-col gap-2">
            {links.map((link) => {
              const Icon = link.icon;

              const isActive =
                link.href === '/dashboard'
                  ? pathname === '/dashboard'
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setOpen(false);
                    onNavigate?.();
                  }}
                  className={clsx(
                    'flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition',
                    {
                      'bg-sky-100 text-sky-700': isActive,
                      'text-gray-600 hover:bg-sky-50 hover:text-sky-700': !isActive,
                    }
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="hidden h-full w-64 flex-col border-r bg-white lg:flex">
        <div className="flex flex-col gap-2 p-3">
          <nav className="flex flex-col gap-2">
            {links.map((link) => {
              const Icon = link.icon;

              const isActive =
                link.href === '/dashboard'
                  ? pathname === '/dashboard'
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={clsx(
                    'flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition',
                    {
                      'bg-sky-100 text-sky-700': isActive,
                      'text-gray-600 hover:bg-sky-50 hover:text-sky-700': !isActive,
                    }
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}