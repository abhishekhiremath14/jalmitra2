
import { useState } from 'react';
import {
  BatteryCharging,
  Calendar,
  Droplet,
  Gauge,
  MapPin,
  RefreshCw,
  Signal,
  Thermometer,
  Waves,
  X,
} from 'lucide-react';
import {
  evaluatePh,
  evaluateTds,
  evaluateTemperature,
  evaluateWaterLevel,
} from '../../utils/waterThresholds.js';
import {
  ConditionBadge,
  ConnectionBadge,
  WaterSafetyBadge,
} from '../common/StatusBadge.jsx';

export function DeviceDetailsModal({ device, onClose, onSyncDevice }) {
  const [syncing, setSyncing] = useState(false);

  if (!device) return null;

  const phEval = evaluatePh(device.readings.ph);
  const tdsEval = evaluateTds(device.readings.tds);
  const tempEval = evaluateTemperature(device.readings.temperature);
  const levelEval = evaluateWaterLevel(device.readings.waterLevel);

  const handleSync = async () => {
    setSyncing(true);

    try {
      await onSyncDevice(device.deviceId);
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="device-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[12px] border border-slate-200 bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold tabular-nums text-[#15365C]">
                {device.deviceId}
              </span>
              <span aria-hidden="true">·</span>
              <span>{device.deviceType}</span>
              <span aria-hidden="true">·</span>
              <span>{device.ward}</span>
            </div>

            <h2
              id="device-modal-title"
              className="mt-1 font-display text-lg font-semibold text-slate-900"
            >
              {device.deviceName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close device details"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] bg-[#F4F6F9] px-4 py-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <ConnectionBadge status={device.connectionStatus} />
              <WaterSafetyBadge status={device.waterSafety} />
            </div>

            <button
              type="button"
              onClick={handleSync}
              disabled={syncing}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2874C8] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1F61AC] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>
                {syncing ? 'Checking Sensor...' : 'Sync Latest Reading'}
              </span>
            </button>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900">
              Current Water Quality Readings
            </h3>

            <p className="mt-0.5 text-xs tabular-nums text-slate-500">
              Recorded: {device.readings.recordedAt}
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-[10px] border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Droplet
                      className="h-4 w-4 text-[#2874C8]"
                      aria-hidden="true"
                    />
                    pH Level
                  </span>

                  <ConditionBadge
                    condition={phEval.condition}
                    label={phEval.label}
                  />
                </div>

                <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
                  {device.readings.ph}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {phEval.guidance}
                </p>
              </div>

              <div className="rounded-[10px] border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Gauge
                      className="h-4 w-4 text-[#15365C]"
                      aria-hidden="true"
                    />
                    Total Dissolved Solids (TDS)
                  </span>

                  <ConditionBadge
                    condition={tdsEval.condition}
                    label={tdsEval.label}
                  />
                </div>

                <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
                  {device.readings.tds}{' '}
                  <span className="text-sm font-medium text-slate-500">
                    ppm
                  </span>
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {tdsEval.guidance}
                </p>
              </div>

              <div className="rounded-[10px] border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Thermometer
                      className="h-4 w-4 text-amber-600"
                      aria-hidden="true"
                    />
                    Temperature
                  </span>

                  <ConditionBadge
                    condition={tempEval.condition}
                    label={tempEval.label}
                  />
                </div>

                <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
                  {device.readings.temperature}°C
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {tempEval.guidance}
                </p>
              </div>

              <div className="rounded-[10px] border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Waves
                      className="h-4 w-4 text-[#249B62]"
                      aria-hidden="true"
                    />
                    Water Level
                  </span>

                  <ConditionBadge
                    condition={levelEval.condition}
                    label={levelEval.label}
                  />
                </div>

                <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900">
                  {device.readings.waterLevel}%
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {levelEval.guidance}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="font-display text-sm font-semibold text-slate-900">
              Hardware & Site Information
            </h3>

            <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />

                <div>
                  <dt className="text-xs text-slate-500">Location</dt>
                  <dd className="font-medium text-slate-900">
                    {device.location}
                  </dd>
                  <dd className="font-mono text-xs text-slate-500">
                    {device.coordinates}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <BatteryCharging
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />

                <div>
                  <dt className="text-xs text-slate-500">Battery & Power</dt>
                  <dd className="font-medium tabular-nums text-slate-900">
                    {device.batteryPercent}% · {device.powerSource}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Signal
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />

                <div>
                  <dt className="text-xs text-slate-500">Network Signal</dt>
                  <dd className="font-medium text-slate-900">
                    {device.signalStrength} (Turbidity:{' '}
                    {device.readings.turbidityNtu} NTU)
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Calendar
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />

                <div>
                  <dt className="text-xs text-slate-500">Installed Date</dt>
                  <dd className="font-medium tabular-nums text-slate-900">
                    {device.installedDate}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-slate-200 bg-slate-50 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
