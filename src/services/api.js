
import {
  DEFAULT_PANCHAYAT_MEMBER,
  HISTORICAL_TRENDS_BY_TIMEFRAME,
  INITIAL_ALERTS,    
  INITIAL_DEVICES,
} from '../data/mockData.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';




const STORAGE_KEYS = {
  DEVICES: 'swqms_devices_v1',
  ALERTS: 'swqms_alerts_v1',
  PROFILE: 'swqms_profile_v1',
  AUTH: 'swqms_auth_session_v1',
};

const delay = (ms = 220) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

function getStoredData(key, defaultValue) {
  try {
    const savedData = localStorage.getItem(key);

    return savedData ? JSON.parse(savedData) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveStoredData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    return;
  }
}

export const waterPortalApi = {
  API_BASE_URL,

  async getDevices() {
    await delay();

    const devices = getStoredData(
      STORAGE_KEYS.DEVICES,



      INITIAL_DEVICES
    );

    return {
      success: true,
      data: devices,
    };
  },

  async refreshDeviceSync(deviceId) {
    await delay(350);

    const devices = getStoredData(
      STORAGE_KEYS.DEVICES,
      INITIAL_DEVICES
    );

    const updatedDevices = devices.map((device) => {
      if (device.deviceId !== deviceId) {
        return device;
      }

      if (device.connectionStatus === 'Offline') {
        return {
          ...device,



          
          lastUpdated: 'Sync attempted just now',
        };
      }

      return {
        ...device,
        lastUpdated: 'Just now',
        readings: {
          ...device.readings,
          recordedAt: '16 Dec 2026, Just now',
        },
      };
    });

    saveStoredData(STORAGE_KEYS.DEVICES, updatedDevices);

    return {
      success: true,
      data: updatedDevices,
    };
  },

  async getAlerts() {
    await delay();

    const alerts = getStoredData(
      STORAGE_KEYS.ALERTS,
      INITIAL_ALERTS
    );

    return {
      success: true,
      data: alerts,
    };
  },

  async updateAlertStatus(alertId, status) {
    await delay(180);

    const alerts = getStoredData(
      STORAGE_KEYS.ALERTS,
      INITIAL_ALERTS
    );

    const updatedAlerts = alerts.map((alert) => {
      if (alert.alertId === alertId) {
        return {
          ...alert,
          status,
        };
      }

      return alert;
    });

    saveStoredData(STORAGE_KEYS.ALERTS, updatedAlerts);

    return {
      success: true,
      data: updatedAlerts,
    };
  },

  async getHistoricalTrends(timeframe) {
    await delay(150);

    return {
      success: true,
      data: HISTORICAL_TRENDS_BY_TIMEFRAME[timeframe],
    };
  },

  async getProfile() {
    await delay(160);

    const profile = getStoredData(
      STORAGE_KEYS.PROFILE,
      DEFAULT_PANCHAYAT_MEMBER
    );

    return {
      success: true,
      data: profile,
    };
  },

  async updateProfile(updatedProfile) {
    await delay(220);

    saveStoredData(STORAGE_KEYS.PROFILE, updatedProfile);

    return {
      success: true,
      data: updatedProfile,
      message: 'Member profile saved.',
    };
  },

  computeDashboardSummary(devices, selectedDeviceId) {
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

    const deviceHealthPercent = totalDevices
      ? Math.round((onlineDevices / totalDevices) * 100)
      : 0;

    const selectedDevice =
      devices.find((device) => device.deviceId === selectedDeviceId) ||
      devices[0];

    const primaryReading = selectedDevice
      ? {
          ph: selectedDevice.readings.ph,
          tds: selectedDevice.readings.tds,
          temperature: selectedDevice.readings.temperature,
          waterLevel: selectedDevice.readings.waterLevel,
          sourceLabel: `${selectedDevice.deviceName} (${selectedDevice.deviceId})`,
        }
      : {
          ph: 7.2,
          tds: 220,
          temperature: 28,
          waterLevel: 78,
          sourceLabel: 'Primary Overhead Water Tank (SWQ-101)',
        };

    return {
      totalDevices,
      onlineDevices,
      offlineDevices,
      unsafeSources,
      deviceHealthPercent,
      primaryReading,
    };
  },

  getAuthSession() {
    return getStoredData(STORAGE_KEYS.AUTH, true);
  },

  setAuthSession(isAuthenticated) {
    saveStoredData(STORAGE_KEYS.AUTH, isAuthenticated);
  },
};
