
import Device from '../models/Device.js';
import Reading from '../models/Reading.js';
import Alert from '../models/Alert.js';

function evaluateWaterSafety(data) {
  if (
    data.ph < 6.5 ||
    data.ph > 8.5 ||
    data.tds > 500
  ) return 'Unsafe';

  if (
    data.tds > 300 ||
    data.waterLevel < 45 ||
    data.turbidityNtu > 1
  ) return 'Warning';

  return 'Safe';
}

function generateAlerts(data)  {
  const alerts = [];

  if (data.ph < 6.5 || data.ph > 8.5) {
    alerts.push({
      alertType: 'Abnormal pH Detected',
      description: `Current pH: ${data.ph}`,
      severity: 'Critical'
    });
  }

  if (data.tds > 500) {
    alerts.push({
      alertType: 'High TDS Detected',
      description: `Current TDS: ${data.tds} ppm`,
      severity: 'Critical'
    });
  } else if (data.tds > 300) {
    alerts.push({
      alertType: 'Elevated TDS',
      description: `Current TDS: ${data.tds} ppm`,
      severity: 'Warning'
    });
  }

  if (data.waterLevel < 25) {
    alerts.push({
      alertType: 'Critical Low Water Level',
      description: `Water level: ${data.waterLevel}%`,
      severity: 'Critical'
    });
  } else if (data.waterLevel < 45) {
    alerts.push({
      alertType: 'Low Water Level',
      description: `Water level: ${data.waterLevel}%`,
      severity: 'Warning'
    });
  }

  if (data.turbidityNtu > 5) {
    alerts.push({
      alertType: 'High Turbidity',
      description: `Turbidity: ${data.turbidityNtu} NTU`,
      severity: 'Critical'
    });
  } else if (data.turbidityNtu > 1) {
    alerts.push({
      alertType: 'Elevated Turbidity',
      description: `Turbidity: ${data.turbidityNtu} NTU`,
      severity: 'Warning'
    });
  }

  return alerts;
}

// Receive ESP32 sensor data
export async function receiveSensorData(req, res) {
  try {
    const {
      deviceId,
      ph,
      tds,
      temperature,
      waterLevel,
      turbidityNtu,
      batteryPercent
    } = req.body;

    if (!deviceId) {
      return res.status(400).json({
        success: false,
        message: 'Device ID rquired'
      });    
    }

    const values = {
      ph,
      tds,
      temperature,
      waterLevel,
      turbidityNtu,
      batteryPercent
    };

    for (const [key, value] of Object.entries(values)) {
      if (
        typeof value !== 'nmber' ||
        !Number.isFinite(value)
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid sensr value: ${key}`
        });
      }
    }

    if (
      ph < 0 || ph > 14 ||
      tds < 0 ||
      temperature < -20 || temperature > 100 ||
      waterLevel < 0 || waterLevel > 100 ||
      turbidityNtu < 0 ||
      batteryPercent < 0 || batteryPercent > 100
    ) {
      return res.status(400).json({
        success: false,
        message: 'Sensor value out of range'
      });
    }

    const now = new Date();

    const device = await Device.findOneAndUpdate(
      { deviceId },
      {
        $set: {
          connectionStatus: 'Online',
          lastSeen: now,
          batteryPercent,
          readings: {
            ph,
            tds,
            temperature,
            waterLevel,
            turbidityNtu,
            recordedAt: now
          }
        },
        $setOnInsert: {
          deviceName: `Water Sensor ${deviceId}`,
          location: 'Anagodu, Davanagere',
          district: 'Davanagere',
          state: 'Karnataka',
          ward: 'Ward 1',
          deviceType: 'Water Tank'
        }
      },
      {
        upsert: true,
        new: true
      }
    );

    const reading = await Reading.create({
      deviceId,
      ph,
      tds,
      temperature,
      waterLevel,
      turbidityNtu,
      batteryPercent,
      recordedAt: now
    });

    const waterSafety = evaluateWaterSafety({
      ph,




      tds,
      waterLevel,
      turbidityNtu
    });

    device.waterSafety = waterSafety;
    await device.save();

    const currentAlerts = generateAlerts({
  ph,
  tds,
  waterLevel,
  turbidityNtu
});

    const currentTypes = currentAlerts.map(
      alert => alert.alertType
    );

    await Alert.updateMany(
      {
        deviceId,
        status: { $ne: 'Resolved' },
        alertType: { $nin: currentTypes }
      },
      {
        $set: { status: 'Resolved' }
      }
    );

    for (const alert of currentAlerts) {
      const existing = await Alert.findOne({
        deviceId,
        alertType: alert.alertType,           
        status: { $ne: 'Resolved' }
      });

      if (!existing) {
        await Alert.create({
          alertId: `ALT-${Date.now()}-${Math.random()
            .toString(36).slice(2, 7)}`,
          deviceId,
          deviceName: device.deviceName,
          location: device.location,
          ...alert,
          status: 'Active',
          dateTime: now
        });
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Sensor data received successfully',
      data: {
        deviceId,
        waterSafety,
        reading
      }
    });

  } catch (error) {
  console.error("SENSOR DATA ERROR:", error);

  return res.status(500).json({
    success: false,
    message: "Sensor data procesing failed",
    error: error.message
  });
}
}

// Get all devices
export async function getDevices(req, res) {
  try {
    const devices = await Device.find().lean();

    const data = devices.map(device => {
      const online = device.lastSeen &&
        Date.now() - new Date(device.lastSeen).getTime() < 120000;

      return {
        ...device,
        connectionStatus: online ? 'Online' : 'Offline',
        lastUpdated: device.lastSeen
          ? `${Math.floor(
              (Date.now() - new Date(device.lastSeen).getTime()) / 60000
            )} mins ago`
          : 'Never',
        readings: device.readings || {}
      };
    });

    res.json({
      success: true,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

// Get historical readings
export async function getReadings(req, res) {
  try {
    const { deviceId } = req.params;

    const limit = Math.min(
      Math.max(Number(req.query.limit) || 100, 1),
      1000
    );

    const readings = await Reading.find({ deviceId })
      .sort({ recordedAt: -1 })
      .limit(limit)
      .lean();

    res.json({
      success: true,
      data: readings.reverse()
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

// Get alerts
export async function getAlerts(req, res) {
  try {
    const alerts = await Alert.find()
      .sort({ dateTime: -1 })
      .lean();

    res.json({
      success: true,
      data: alerts.map(alert => ({
        ...alert,
        dateTime: new Date(alert.dateTime).toLocaleString('en-IN')
      }))
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

// Update alert status
export async function updateAlertStatus(req, res) {
  try {
    const { status } = req.body;

    if (!['Active', 'Acknowledged', 'Resolved'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid alert status'
      });
    }

    const alert = await Alert.findOneAndUpdate(
      { alertId: req.params.alertId },
      { status },
      { new: true }
    );

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Alert not found'
      });
    }

    res.json({
      success: true,
      data: alert
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}
