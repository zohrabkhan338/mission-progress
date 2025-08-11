import mongoose, { Schema, Document } from "mongoose";

export interface IMission extends Document {
  name: string;
  description: string;
  totalSteps: number;
  xpPerStep: number;
  totalXP: number;
}

const MissionSchema = new Schema<IMission>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  totalSteps: { type: Number, required: true },
  xpPerStep: { type: Number, required: true },
  totalXP: { type: Number, required: true },
});

export default mongoose.model<IMission>("Mission", MissionSchema);
