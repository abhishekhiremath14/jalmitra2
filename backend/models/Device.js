
import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },







    deviceName: {
      type: String,
      default: 'Water Monitorng Device'
    },

    location: {
      type: String,
      default: 'Anagodu, Davanagere'
    },




    district: {
      type: String,
      default: 'Davanagere'
    },

    state: {
      type: String,
      default: 'Karnataka'
    },

    ward: {
      type: String,
      default: 'Ward 1'
    },


    

    deviceType: {
      type: String,
      default: 'Water Tank'
    },

    connectionStatus: {
      type: String,
      enum: ['Online', 'Offline'],
      default: 'Offline'
    },

    waterSafety: {
      type: String,
      enum: ['Safe', 'Warning', 'Unsafe'],
      default: 'Safe'
    },

    batteryPercent: {
      type: Number,
      default: 100
    },

    signalStrength: {
      type: String,
      default: 'Unknown'
    },

    powerSource: {
      type: String,
      default: 'Solar + Battery'
    },

    installedDate: {
      type: Date,
      default: Date.now
    },

    lastSeen: Date,

    readings: {
      ph: Number,
      tds: Number,
      temperature: Number,
      waterLevel: Number,
      turbidityNtu: Number,
      recordedAt: Date
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Device', deviceSchema);
