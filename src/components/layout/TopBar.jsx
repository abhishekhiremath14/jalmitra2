
import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronRight,
  Menu,
  ShieldCheck,
} from 'lucide-react';
import { SeverityBadge } from '../common/StatusBadge.jsx';

const PAGE_TITLES = {
  dashboard: 'Water Quality Dashboard',
  devices: 'IoT Sensor Devices',
  alerts: 'Water Safety & Device Alerts',
  profile: 'Panchayat Member Profile',
};

export function TopBar({
  activePage,
  member,
  alerts,
  onNavigate,
  onOpenMobileMenu,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activeAlerts = alerts.filter(
    (alert) => alert.status !== 'Resolved'
  );

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setNotifOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handleNavigate = (page) => {
    setNotifOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-[#249B62]"
                aria-hidden="true"
              />

              <span className="truncate">
                {member.panchayatName} · {member.district}, {member.state}
              </span>
            </div>

            <h1 className="font-display truncate text-base font-semibold text-[#15365C] sm:text-lg">
              {PAGE_TITLES[activePage]}
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label={`Notifications (${activeAlerts.length} active)`}
              aria-expanded={notifOpen}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#2874C8]"
            >
              <Bell className="h-4.5 w-4.5" aria-hidden="true" />

              {activeAlerts.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-semibold tabular-nums text-white">
                  {activeAlerts.length}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-[10px] border border-slate-200 bg-white shadow-xl sm:w-96">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                  <span className="font-display text-sm font-semibold text-slate-900">
                    Active Notifications ({activeAlerts.length})
                  </span>

                  <button
                    type="button"
                    onClick={() => handleNavigate('alerts')}
                    className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-[#2874C8] hover:underline"
                  >
                    <span>View all</span>
                    <ChevronRight
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                  {activeAlerts.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-slate-500">
                      All water sources are clear with no active alerts.
                    </div>
                  ) : (
                    activeAlerts.slice(0, 4).map((alert) => (
                      <button
                        key={alert.alertId}
                        type="button"
                        onClick={() => handleNavigate('alerts')}
                        className="flex w-full flex-col gap-1.5 px-4 py-3 text-left transition-colors hover:bg-slate-50"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-semibold text-slate-900">
                            {alert.deviceName}
                          </span>

                          <SeverityBadge severity={alert.severity} />
                        </div>

                        <p className="line-clamp-2 text-xs text-slate-600">
                          {alert.alertType}
                        </p>

                        <span className="text-[11px] tabular-nums text-slate-400">
                          {alert.dateTime}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#2874C8]"
          >
            <img
              src={member.avatarUrl}
              alt={member.fullName}
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-md bg-slate-100 object-cover"
            />

            <div className="hidden sm:block">
              <p className="whitespace-nowrap text-xs font-semibold leading-tight text-slate-900">
                {member.fullName}
              </p>

              <p className="whitespace-nowrap text-[11px] leading-tight text-slate-500">
                {member.memberId}
              </p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
