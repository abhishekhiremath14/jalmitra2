
import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Cpu,
  Droplet,
  Gauge,
  RefreshCw,
  Thermometer,   
  Waves,
  Wifi,
  WifiOff,
} from 'lucide-react';


import {
  AlertStatusBadge,
  SeverityBadge,
} from '../components/common/StatusBadge.jsx';

import {
  evaluatePh,
  evaluateTds,
  evaluateTemperature,
  evaluateWaterLevel,
} from '../utils/waterThresholds.js';

export function DashboardPage({
  devices,
  alerts,
  historyData,
  timeframe,
  onTimeframeChange,
  isLoading,
  isChartLoading,
  onRefreshDashboard,
  onNavigate,
}) {
  const [selectedSourceId, setSelectedSourceId] = useState('SWQ-101');
  const [selectedMetric, setSelectedMetric] = useState('ph');
  const [refreshing, setRefreshing] = useState(false);

  const stats = useMemo(() => {
    const totalDevices = devices.length;

    const onlineDevices = devices.filter(
      (device) => device.connectionStatus === 'Online'
    ).length;

    const offlineDevices = devices.filter(
      (device) => device.connectionStatus === 'Offline'
    ).length;

    const unsafeSources = devices.filter(
      (device) => device.waterSafety === 'Unsafe'
    ).length;

    const healthPercent = totalDevices
      ? Math.round((onlineDevices / totalDevices) * 100)
      : 0;

    return {
      totalDevices,
      onlineDevices,
      offlineDevices,
      unsafeSources,
      healthPercent,
    };
  }, [devices]);

  const activeSource = useMemo(() => {
    return (
      devices.find((device) => device.deviceId === selectedSourceId) ||
      devices[0] ||
      null
    );
  }, [devices, selectedSourceId]);

  const sourceBreakdown = useMemo(() => {
    const deviceTypes = [
      'Village Tap',
      'Water Tank',
      'Borewell',
      'Pond',
    ];

    return deviceTypes.map((type) => {
      const matchingDevices = devices.filter(
        (device) => device.deviceType === type
      );

      const onlineCount = matchingDevices.filter(
        (device) => device.connectionStatus === 'Online'
      ).length;

      return {
        type,
        total: matchingDevices.length,
        online: onlineCount,
      };
    });
  }, [devices]);

  const recentAlerts = useMemo(() => {
    return alerts.slice(0, 4);
  }, [alerts]);

  const handleRefresh = async () => {
    setRefreshing(true);

    try {
      await onRefreshDashboard();
    } finally {
      setRefreshing(false);
    }
  };



  const phValue = activeSource ? activeSource.readings.ph : 7.2;
  const tdsValue = activeSource ? activeSource.readings.tds : 220;
  const tempValue = activeSource ? activeSource.readings.temperature : 28;
  const levelValue = activeSource ? activeSource.readings.waterLevel : 78;

  const phStatus = evaluatePh(phValue);
  const tdsStatus = evaluateTds(tdsValue);
  const tempStatus = evaluateTemperature(tempValue);
  const levelStatus = evaluateWaterLevel(levelValue);

  const getConditionBadgeStyle = (condition) => {
    if (condition === 'Safe') {
      return 'bg-[#249B62]/12 text-[#1A7A4C]';
    }

    if (condition === 'Warning') {
      return 'bg-amber-50 text-amber-800';
    }

    return 'bg-red-50 text-red-700';
  };

  const getConditionBarColor = (condition) => {
    if (condition === 'Safe') {
      return 'bg-[#249B62]';
    }

    if (condition === 'Warning') {
      return 'bg-amber-500';
    }

    return 'bg-red-600';
  };

  return (
    <div className="space-y-6">

      <div className="flex flex-col gap-3 rounded-[10px] border border-slate-200/90 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#2874C8]">
            Gram Panchayat Water Supply Overview
          </p>

          <p className="mt-0.5 text-sm text-slate-600">
            Smart Monitoring, Safe Drinking Water, Healthy Villages.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="source-selector" className="sr-only">
            Select water source for live readings
          </label>

          <select
            id="source-selector"
            value={activeSource?.deviceId || ''}
            onChange={(event) => setSelectedSourceId(event.target.value)}
            className="rounded-lg border border-slate-200 bg-[#F4F6F9] px-3 py-2 text-xs font-medium text-slate-800 focus:border-[#2874C8] focus:outline-none"
          >
            {devices.map((device) => (
              <option key={device.deviceId} value={device.deviceId}>
                {device.deviceName} ({device.deviceId})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#15365C] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0F2845] disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />

            <span>
              {refreshing ? 'Refreshing...' : 'Refresh Readings'}
            </span>
          </button>
        </div>
      </div>

      <section aria-label="System summary statistics">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Total Devices
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-[#15365C] tabular-nums">
                  {stats.totalDevices}
                </p>

                <p className="mt-1.5 text-xs text-slate-500">
                  Sensors across all village wards
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#15365C]/10 text-[#15365C]">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Online Devices
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-[#249B62] tabular-nums">
                  {stats.onlineDevices}
                </p>

                <p className="mt-1.5 text-xs text-slate-500">
                  Actively sending water readings
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#249B62]/12 text-[#249B62]">
                <Wifi className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Offline Devices
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-slate-800 tabular-nums">
                  {stats.offlineDevices}
                </p>

                <p className="mt-1.5 text-xs text-slate-500">
                  Need battery or network check
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-slate-100 text-slate-700">
                <WifiOff className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Unsafe Water Sources
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-red-600 tabular-nums">
                  {stats.unsafeSources}
                </p>

                <p className="mt-1.5 text-xs text-slate-500">
                  Requires immediate attention
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-red-50 text-red-600">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </div>

        </div>
      </section>

      <section aria-label="Live water quality sensor readings">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Water Quality Monitoring
            </h2>

            <p className="text-xs text-slate-500">
              Showing readings for{' '}
              <span className="font-medium text-slate-700">
                {activeSource?.deviceName}
              </span>
              {' '}· {activeSource?.location}
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#249B62]" />
              Safe
            </span>

            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              Warning
            </span>

            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
              Critical
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Droplet className="h-4.5 w-4.5 text-[#2874C8]" aria-hidden="true" />
                <span>pH Level</span>
              </div>

              <span className={`rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap ${getConditionBadgeStyle(phStatus.condition)}`}>
                {phStatus.condition}
              </span>
            </div>

            <p className="mt-3 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {phValue}
            </p>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${getConditionBarColor(phStatus.condition)}`}
                style={{
                  width: `${Math.min(100, Math.max(10, (phValue / 14) * 100))}%`,
                }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
              <span>{phStatus.label}</span>
              <span className="tabular-nums">{phStatus.safeRangeText}</span>
            </div>
          </div>

          <div className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Gauge className="h-4.5 w-4.5 text-[#15365C]" aria-hidden="true" />
                <span>TDS</span>
              </div>

              <span className={`rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap ${getConditionBadgeStyle(tdsStatus.condition)}`}>
                {tdsStatus.condition}
              </span>
            </div>

            <p className="mt-3 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {tdsValue}{' '}
              <span className="text-base font-medium text-slate-500">
                ppm
              </span>
            </p>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${getConditionBarColor(tdsStatus.condition)}`}
                style={{
                  width: `${Math.min(100, Math.max(10, (tdsValue / 800) * 100))}%`,
                }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
              <span>{tdsStatus.label}</span>
              <span className="tabular-nums">{tdsStatus.safeRangeText}</span>
            </div>
          </div>

          <div className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Thermometer className="h-4.5 w-4.5 text-amber-600" aria-hidden="true" />
                <span>Temperature</span>
              </div>

              <span className={`rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap ${getConditionBadgeStyle(tempStatus.condition)}`}>
                {tempStatus.condition}
              </span>
            </div>

            <p className="mt-3 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {tempValue}°C
            </p>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${getConditionBarColor(tempStatus.condition)}`}
                style={{
                  width: `${Math.min(100, Math.max(10, (tempValue / 50) * 100))}%`,
                }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
              <span>{tempStatus.label}</span>
              <span className="tabular-nums">{tempStatus.safeRangeText}</span>
            </div>
          </div>

          <div className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Waves className="h-4.5 w-4.5 text-[#249B62]" aria-hidden="true" />
                <span>Water Level</span>
              </div>

              <span className={`rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap ${getConditionBadgeStyle(levelStatus.condition)}`}>
                {levelStatus.condition}
              </span>
            </div>

            <p className="mt-3 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {levelValue}%
            </p>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${getConditionBarColor(levelStatus.condition)}`}
                style={{
                  width: `${Math.min(100, Math.max(5, levelValue))}%`,
                }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
              <span>{levelStatus.label}</span>
              <span className="tabular-nums">{levelStatus.safeRangeText}</span>
            </div>
          </div>

        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

        <section className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2">
              <Activity className="h-4.5 w-4.5 text-[#2874C8]" aria-hidden="true" />

              <h2 className="font-display text-base font-semibold text-slate-900">
                Device Health
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('devices')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#2874C8] hover:underline whitespace-nowrap"
            >
              <span>Manage Devices</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-xs text-slate-500">
                Overall Network Health
              </p>

              <p className="mt-1 font-display text-3xl font-bold text-[#15365C] tabular-nums">
                {stats.healthPercent}%
              </p>
            </div>

            <div className="text-right text-xs text-slate-600 tabular-nums">
              <p className="font-medium text-[#1A7A4C]">
                {stats.onlineDevices} Online
              </p>

              <p className="text-red-600">
                {stats.offlineDevices} Offline
              </p>
            </div>
          </div>

          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#249B62] transition-all"
              style={{ width: `${stats.healthPercent}%` }}
            />
          </div>

          <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
            {sourceBreakdown.map((item) => (
              <div
                key={item.type}
                className="flex items-center justify-between py-2.5 text-sm"
              >
                <span className="font-medium text-slate-700">
                  {item.type}
                </span>

                <span className="text-xs text-slate-600 tabular-nums">
                  <strong className="font-semibold text-slate-900">
                    {item.online}
                  </strong>{' '}
                  / {item.total} online
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[10px] border border-slate-200/90 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                Recent Alerts
              </h2>

              <p className="text-xs text-slate-500">
                Water quality warnings and sensor connection failures
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('alerts')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#2874C8] hover:underline whitespace-nowrap"
            >
              <span>All Alerts</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2 divide-y divide-slate-100">
            {recentAlerts.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No recent alerts recorded.
              </p>
            ) : (
              recentAlerts.map((alert) => (
                <div
                  key={alert.alertId}
                  className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <SeverityBadge severity={alert.severity} />

                      <span className="text-sm font-semibold text-slate-900">
                        {alert.alertType}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600">
                      {alert.deviceName} · {alert.location}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 sm:flex-col sm:items-end sm:gap-1">
                    <AlertStatusBadge status={alert.status} />

                    <span className="text-[11px] text-slate-500 tabular-nums">
                      {alert.dateTime}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
