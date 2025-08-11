import mongoose, { Schema, Document, Types } from "mongoose";

export interface IMissionProgress extends Document {
  userId: Types.ObjectId;
  missionId: Types.ObjectId;
  currentStep: number;
  completed: boolean;
  xpEarned: number;
}

const MissionProgressSchema = new Schema<IMissionProgress>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  missionId: { type: Schema.Types.ObjectId, ref: "Mission", required: true },
  currentStep: { type: Number, default: 0 },
  completed: { type: Boolean, default: false },
  xpEarned: { type: Number, default: 0 },
});

export default mongoose.model<IMissionProgress>(
  "MissionProgress",
  MissionProgressSchema
);
