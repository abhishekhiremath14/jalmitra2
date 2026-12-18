
import { useMemo, useState } from 'react';
import { Bell, Check, CheckCheck, Search } from 'lucide-react';

import { EmptyState } from '../components/common/EmptyState.jsx';

import {
  AlertStatusBadge,
  SeverityBadge,
} from '../components/common/StatusBadge.jsx';

export function AlertsPage({
  alerts,
  isLoading,
  onUpdateAlertStatus,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [updatingId, setUpdatingId] = useState(null);

  const counts = useMemo(() => {
    const criticalActive = alerts.filter(
      (alert) =>
        alert.severity === 'Critical' &&
        alert.status !== 'Resolved'
    ).length;

    const warningActive = alerts.filter(
      (alert) =>
        alert.severity === 'Warning' &&
        alert.status !== 'Resolved'
    ).length;

    const resolvedTotal = alerts.filter(
      (alert) => alert.status === 'Resolved'
    ).length;

    return {
      criticalActive,
      warningActive,
      resolvedTotal,
    };
  }, [alerts]);

  const filteredAlerts = useMemo(() => {
    const searchText = searchQuery.trim().toLowerCase();

    return alerts.filter((alert) => {
      const matchesSearch =
        !searchText ||
        alert.alertId.toLowerCase().includes(searchText) ||
        alert.deviceName.toLowerCase().includes(searchText) ||
        alert.location.toLowerCase().includes(searchText) ||
        alert.alertType.toLowerCase().includes(searchText);

      const matchesSeverity =
        severityFilter === 'All' ||
        alert.severity === severityFilter;

      const matchesStatus =
        statusFilter === 'All' ||
        alert.status === statusFilter;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [alerts, searchQuery, severityFilter, statusFilter]);

  const handleStatusChange = async (alertId, status) => {
    setUpdatingId(alertId);

    try {
      await onUpdateAlertStatus(alertId, status);
    } finally {
      setUpdatingId(null);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSeverityFilter('All');
    setStatusFilter('All');
  };

  if (isLoading) {
    return <TableSkeleton rows={6} cols={7} />;
  }

  return (
    <div className="space-y-5">

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-[10px] border border-slate-200/90 bg-white px-5 py-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">
            Open Critical Alerts
          </p>

          <p className="mt-1.5 font-display text-2xl font-bold text-red-600 tabular-nums">
            {counts.criticalActive}
          </p>
        </div>

        <div className="rounded-[10px] border border-slate-200/90 bg-white px-5 py-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">
            Open Warning Alerts
          </p>

          <p className="mt-1.5 font-display text-2xl font-bold text-orange-600 tabular-nums">
            {counts.warningActive}
          </p>
        </div>

        <div className="rounded-[10px] border border-slate-200/90 bg-white px-5 py-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">
            Resolved Notifications
          </p>

          <p className="mt-1.5 font-display text-2xl font-bold text-[#249B62] tabular-nums">
            {counts.resolvedTotal}
          </p>
        </div>

      </div>

      <div className="rounded-[10px] border border-slate-200/90 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

          <div className="relative flex-1 lg:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search Alert ID, device, or issue..."
              aria-label="Search alerts"
              className="w-full rounded-lg border border-slate-200 bg-[#F4F6F9] py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2874C8] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">

            <div className="inline-flex rounded-lg bg-[#F4F6F9] p-1">
              {['All', 'Critical', 'Warning', 'Info'].map((severity) => (
                <button
                  key={severity}
                  type="button"
                  onClick={() => setSeverityFilter(severity)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    severityFilter === severity
                      ? 'bg-[#15365C] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {severity}
                </button>
              ))}
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by alert status"
              className="rounded-lg border border-slate-200 bg-[#F4F6F9] px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#2874C8] focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Acknowledged">Acknowledged</option>
              <option value="Resolved">Resolved</option>
            </select>

          </div>
        </div>
      </div>

      {filteredAlerts.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-6 w-6" />}
          title="No alerts match this filter"
          description="No water quality or device connectivity alerts match your current selection."
          actionLabel="Reset Alert Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="overflow-hidden rounded-[10px] border border-slate-200/90 bg-white shadow-sm">

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">

              <thead>
                <tr className="border-b border-slate-200 bg-[#F4F6F9] text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5 whitespace-nowrap">Alert ID</th>
                  <th className="px-5 py-3.5">Device Name</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="px-5 py-3.5">Alert Type</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">Severity</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">Date and Time</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">Alert Status</th>
                  <th className="px-5 py-3.5 text-right whitespace-nowrap">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredAlerts.map((alert) => {
                  const isBusy = updatingId === alert.alertId;

                  return (
                    <tr
                      key={alert.alertId}
                      className="align-top transition-colors hover:bg-slate-50/80"
                    >

                      <td className="px-5 py-4 font-mono text-xs font-semibold text-[#15365C] tabular-nums whitespace-nowrap">
                        {alert.alertId}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-900">
                          {alert.deviceName}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-500 font-mono">
                          {alert.deviceId}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {alert.location}
                      </td>

                      <td className="px-5 py-4 max-w-xs">
                        <p className="font-medium text-slate-900">
                          {alert.alertType}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-500">
                          {alert.description}
                        </p>
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap">
                        <SeverityBadge severity={alert.severity} />
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {alert.dateTime}
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap">
                        <AlertStatusBadge status={alert.status} />
                      </td>

                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">

                          {alert.status === 'Active' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                handleStatusChange(
                                  alert.alertId,
                                  'Acknowledged'
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                            >
                              <Check
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Acknowledge</span>
                            </button>
                          )}

                          {alert.status !== 'Resolved' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                handleStatusChange(
                                  alert.alertId,
                                  'Resolved'
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-[#249B62] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-[#1E8251] disabled:opacity-50 whitespace-nowrap shrink-0"
                            >
                              <CheckCheck
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Resolve</span>
                            </button>
                          )}

                          {alert.status === 'Resolved' && (
                            <span className="text-xs text-slate-400">
                              Completed
                            </span>
                          )}

                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        </div>
      )}

    </div>
  );
}
