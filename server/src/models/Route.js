import mongoose from 'mongoose';

const routeHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  source: {
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
    name: { type: String, default: "Selected Location" }
  },
  destination: {
    name: { type: String, required: true },
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
  },
  ETA: { type: String, required: true },
  distance: { type: String, required: true },
}, { timestamps: true });

const RouteHistory = mongoose.model('RouteHistory', routeHistorySchema);
export default RouteHistory;