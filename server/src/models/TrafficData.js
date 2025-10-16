import mongoose from 'mongoose';

const trafficDataSchema = new mongoose.Schema({
  roadId: { type: String, required: true, unique: true },
  congestionLevel: { type: String, enum: ['low', 'medium', 'high', 'blocked'], required: true },
  accidents: { type: Number, default: 0 },
  lastUpdated: { type: Date, default: Date.now },
}, { timestamps: true });

const TrafficData = mongoose.model('TrafficData', trafficDataSchema);
export default TrafficData;