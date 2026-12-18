
import mongoose from 'mongoose';

const readingSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      index: true
    },

    ph: Number,
    tds: Number,
    temperature: Number,
    waterLevel: Number,
    turbidityNtu: Number,

    batteryPercent: Number,

    recordedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

readingSchema.index({ deviceId: 1, recordedAt: -1 });





export default mongoose.model('Reading', readingSchema);
