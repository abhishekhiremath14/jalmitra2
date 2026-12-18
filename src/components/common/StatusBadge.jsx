
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  Wifi,
  WifiOff,
} from 'lucide-react';

const STATUS_STYLES = {
  safe: 'bg-[#249B62]/12 text-[#1A7A4C]',
  warning: 'bg-amber-50 text-amber-800',
  unsafe: 'bg-red-50 text-red-700',
  info: 'bg-[#2874C8]/12 text-[#1D5CA3]',
};

function Badge({ icon: Icon, label, className }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium ${className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ConnectionBadge({ status }) {
  const isOnline = status === 'Online';

  return (
    <Badge
      icon={isOnline ? Wifi : WifiOff}
      label={status}
      className={isOnline ? STATUS_STYLES.safe : STATUS_STYLES.unsafe}
    />
  );
}

export function WaterSafetyBadge({ status }) {
  const config = {
    Safe: {
      icon: CheckCircle2,
      label: 'Safe',
      style: STATUS_STYLES.safe,
    },
    Warning: {
      icon: AlertTriangle,
      label: 'Caution',
      style: STATUS_STYLES.warning,
    },
  };

  const badge = config[status] || {
    icon: AlertCircle,
    label: 'Unsafe',
    style: STATUS_STYLES.unsafe,
  };

  return (
    <Badge
      icon={badge.icon}
      label={badge.label}
      className={badge.style}
    />
  );
}

      export function ConditionBadge({ condition, label }) {
  const config = {
    Safe: {
      icon: CheckCircle2,
      style: STATUS_STYLES.safe,
    },
    Warning: {
      icon: AlertTriangle,
      style: STATUS_STYLES.warning,
    },
  };

  const badge = config[condition] || {
    icon: AlertCircle,
    style: STATUS_STYLES.unsafe,
  };

  return (
    <Badge
      icon={badge.icon}
      label={label}
      className={badge.style}
    />
  );
}

export function SeverityBadge({ severity }) {
  const config = {
    Critical: {
      icon: AlertCircle,
      label: 'Critical',
      style: 'bg-red-50 text-red-700',
    },
    Warning: {
      icon: AlertTriangle,
      label: 'Warning',
      style: 'bg-orange-50 text-orange-700',
    },
  };

  const badge = config[severity] || {
    icon: Info,
    label: 'Info',
    style: STATUS_STYLES.info,
  };






          return (
    <Badge
      icon={badge.icon}
      label={badge.label}
      className={`${badge.style} font-semibold`}
    />
  );
}

export function AlertStatusBadge({ status }) {
  const config = {
    Active: {
      label: 'Active',
      style: STATUS_STYLES.unsafe,
    },
    Acknowledged: {
      label: 'Acknowledged',
      style: STATUS_STYLES.warning,
    },
  };

  const badge = config[status] || {
    label: 'Resolved',
    style: STATUS_STYLES.safe,
  };

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium ${badge.style}`}
    >
      {badge.label}
    </span>
  );
}
