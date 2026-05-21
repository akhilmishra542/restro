import mongoose, { Schema, Document } from "mongoose";
import { Role } from "@/types";

export interface IUserDocument extends Document {
  name: string;
  email: string;
  password: string;
  role: Role;
  restaurantId: string;
  createdAt: Date;
}

const UserSchema = new Schema<IUserDocument>(
  {
    name:         { type: String, required: true, trim: true },
    email:        { type: String, required: true, unique: true, lowercase: true },
    password:     { type: String, required: true },
    role:         { type: String, enum: ["admin", "manager", "waiter", "kitchen"], default: "waiter" },
    restaurantId: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model<IUserDocument>("User", UserSchema);
