
import { useMemo, useState } from 'react';
import { Cpu, Eye, Search } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState.jsx';
import {
  ConnectionBadge,
  WaterSafetyBadge,
} from '../components/common/StatusBadge.jsx';
import { DeviceDetailsModal } from '../components/devices/DeviceDetailsModal.jsx';

export function DevicesPage({ devices, isLoading, onSyncDevice }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [safetyFilter, setSafetyFilter] = useState('All');
  const [selectedDeviceId, setSelectedDeviceId] = useState(null);

  const filteredDevices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return devices.filter((device) => {
      const matchesSearch =
        !query ||
        device.deviceId.toLowerCase().includes(query) ||
        device.deviceName.toLowerCase().includes(query) ||
        device.location.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === 'All' ||
        device.connectionStatus === statusFilter;

      const matchesType =
        typeFilter === 'All' ||
        device.deviceType === typeFilter;

      const matchesSafety =
        safetyFilter === 'All' ||
        device.waterSafety === safetyFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesSafety
      );
    });
  }, [devices, searchQuery, statusFilter, typeFilter, safetyFilter]);

  const selectedDevice = useMemo(() => {
    return devices.find(
      (device) => device.deviceId === selectedDeviceId
    ) || null;
  }, [devices, selectedDeviceId]);

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setTypeFilter('All');
    setSafetyFilter('All');
  };

  if (isLoading) {
    return <TableSkeleton rows={7} cols={7} />;
  }

  const hasActiveFilters =
    searchQuery ||
    statusFilter !== 'All' ||
    typeFilter !== 'All' ||
    safetyFilter !== 'All';

  return (
    <div className="space-y-5">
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
              placeholder="Search by Device ID, name, or location..."
              aria-label="Search water monitoring devices"
              className="w-full rounded-lg border border-slate-200 bg-[#F4F6F9] py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2874C8] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by connection status"
              className="rounded-lg border border-slate-200 bg-[#F4F6F9] px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#2874C8] focus:outline-none"
            >
              <option value="All">All Connections</option>
              <option value="Online">Online Only</option>
              <option value="Offline">Offline Only</option>
            </select>

            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              aria-label="Filter by water source type"
              className="rounded-lg border border-slate-200 bg-[#F4F6F9] px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#2874C8] focus:outline-none"
            >
              <option value="All">All Source Types</option>
              <option value="Village Tap">Village Tap</option>
              <option value="Water Tank">Water Tank</option>
              <option value="Borewell">Borewell</option>
              <option value="Pond">Pond</option>
            </select>

            <select
              value={safetyFilter}
              onChange={(event) => setSafetyFilter(event.target.value)}
              aria-label="Filter by water safety status"
              className="rounded-lg border border-slate-200 bg-[#F4F6F9] px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#2874C8] focus:outline-none"
            >
              <option value="All">All Water Quality</option>
              <option value="Safe">Safe</option>
              <option value="Warning">Caution</option>
              <option value="Unsafe">Unsafe</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium text-[#2874C8] hover:bg-blue-50"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredDevices.length === 0 ? (
        <EmptyState
          icon={<Cpu className="h-6 w-6" />}
          title="No matching devices found"
          description="No IoT water sensors matched your current search or filter criteria. Try clearing the filters to view all 12 Panchayat devices."
          actionLabel="Show All Devices"
          onAction={clearFilters}
        />
      ) : (
        <div className="overflow-hidden rounded-[10px] border border-slate-200/90 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
            <p className="text-sm font-medium text-slate-700 tabular-nums">
              Showing{' '}
              <span className="font-semibold text-slate-900">
                {filteredDevices.length}
              </span>{' '}
              of {devices.length} registered sensors
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F4F6F9] text-xs font-semibold text-slate-600">
                  <th className="whitespace-nowrap px-5 py-3.5">
                    Device ID
                  </th>
                  <th className="px-5 py-3.5">Device Name</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="whitespace-nowrap px-5 py-3.5">
                    Device Type
                  </th>
                  <th className="whitespace-nowrap px-5 py-3.5">
                    Connection Status
                  </th>
                  <th className="whitespace-nowrap px-5 py-3.5">
                    Water Quality
                  </th>
                  <th className="whitespace-nowrap px-5 py-3.5">
                    Last Updated
                  </th>
                  <th className="whitespace-nowrap px-5 py-3.5 text-right">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredDevices.map((device) => (
                  <tr
                    key={device.deviceId}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-semibold text-[#15365C] tabular-nums">
                      {device.deviceId}
                    </td>

                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      {device.deviceName}
                    </td>

                    <td className="px-5 py-3.5 text-slate-600">
                      <span>{device.location}</span>
                      <span className="ml-1.5 text-xs text-slate-400">
                        ({device.ward})
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-700">
                      {device.deviceType}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5">
                      <ConnectionBadge status={device.connectionStatus} />
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5">
                      <WaterSafetyBadge status={device.waterSafety} />
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5 text-xs text-slate-500 tabular-nums">
                      {device.lastUpdated}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedDeviceId(device.deviceId)}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#15365C] transition-colors hover:border-[#2874C8] hover:bg-[#2874C8] hover:text-white"
                      >
                        <Eye
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>View Details</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <DeviceDetailsModal
        device={selectedDevice}
        onClose={() => setSelectedDeviceId(null)}
        onSyncDevice={onSyncDevice}
      />
    </div>
  );
}
