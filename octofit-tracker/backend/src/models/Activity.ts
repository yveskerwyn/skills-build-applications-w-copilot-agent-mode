import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IActivity extends Document {
  title: string;
  type: string;
  duration: number;
  completedAt: Date;
}

const activitySchema = new Schema<IActivity>({
  title: { type: String, required: true, trim: true },
  type: { type: String, required: true, trim: true },
  duration: { type: Number, required: true, min: 1 },
  completedAt: { type: Date, default: Date.now },
});

const Activity: Model<IActivity> = mongoose.model<IActivity>('Activity', activitySchema);

export default Activity;
