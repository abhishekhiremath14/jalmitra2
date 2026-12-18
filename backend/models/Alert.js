
import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    alertId: {
      type: String,
      unique: true
    },

    deviceId: {
      type: String,
      required: true,
      index: true
    },

    deviceName: String,
    location: String,

    alertType: String,
    description: String,

    severity: {
      type: String,
      enum: ['Critical', 'Warning', 'Info']
    },

    status: {
      type: String,
      enum: ['Active', 'Acknowledged', 'Resolved'],
      default: 'Active'
    },

    dateTime: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Alert', alertSchema);
