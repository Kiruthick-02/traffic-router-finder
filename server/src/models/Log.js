import mongoose from 'mongoose';

const logSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: { type: String, required: true },
  level: { type: String, enum: ['info', 'warning', 'error'], default: 'info' },
  details: { type: mongoose.Schema.Types.Mixed },
}, { timestamps: true });

const Log = mongoose.model('Log', logSchema);
export default Log;