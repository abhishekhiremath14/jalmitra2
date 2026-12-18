
import {
  Bell,
  Cpu,
  Droplets,
  Home,
  LogOut,
  User,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'devices', label: 'Devices', icon: Cpu },
  { id: 'alerts', label: 'Alerts', icon: Bell },
  { id: 'profile', label: 'Profile', icon: User },
];

export function Sidebar({
  activePage,
  onNavigate,
  onRequestLogout,
  activeAlertsCount,
  mobileOpen,
  onCloseMobile,
}) {
  const handleSelect = (page) => {
    onNavigate(page);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#15365C] text-white">
      <div className="flex items-center justify-between gap-3 border-b border-white/12 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#2874C8] text-white shadow-sm">
            <Droplets className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <p className="font-display text-sm font-semibold leading-snug text-white">
              Smart Water Quality
            </p>
            <p className="text-xs font-normal text-blue-100/80">
              Monitoring System
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-blue-100 hover:bg-white/10 lg:hidden"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav
        className="flex-1 space-y-1.5 px-3 py-5"
        aria-label="Main Navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-[9px] px-3.5 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive
                  ? 'bg-[#2874C8] text-white shadow-xs'
                  : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className="h-4.5 w-4.5 shrink-0 text-white"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </span>

              {item.id === 'alerts' && activeAlertsCount > 0 && (
                <span className="rounded-md bg-white/15 px-2 py-0.5 text-xs font-semibold tabular-nums text-white">
                  {activeAlertsCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-white/12 px-3 py-4">
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onRequestLogout();
          }}
          className="flex w-full items-center gap-3 whitespace-nowrap rounded-[9px] px-3.5 py-2.5 text-left text-sm font-medium text-blue-100/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <LogOut
            className="h-4.5 w-4.5 shrink-0 text-white"
            aria-hidden="true"
          />
          <span>Logout</span>
        </button>

        <p className="mt-4 px-3.5 text-[11px] leading-relaxed text-blue-200/70">
          Smart Monitoring, Safe Drinking Water, Healthy Villages.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[256px] shrink-0 lg:block">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          <aside className="relative z-50 w-[264px] max-w-[80vw] shrink-0 shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
