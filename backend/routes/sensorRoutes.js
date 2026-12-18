
import express from 'express';

import {
  receiveSensorData,
  getDevices,
  getReadings,
  getAlerts,
  updateAlertStatus
} from '../controllers/sensorController.js';

import { deviceAuth } from '../middleware/deviceAuth.js';
const router = express.Router();

// ESP32 → Backend
router.post(
  '/sensor-data',
  deviceAuth,
  receiveSensorData
);

// React → Backend
router.get('/devices', getDevices);

router.get(
  '/readings/:deviceId',
  getReadings
);

router.get('/alerts', getAlerts);

router.patch(
  '/alerts/:alertId',
  updateAlertStatus
);

export default router;
