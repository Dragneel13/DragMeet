import mongoose, { Schema } from "mongoose";

const meetingSchema = new Schema({
  user_id: { type: String },
  meetingCode: { type: String, required: true },
  date: { type: Date, default: Date.now, requried: true },
});

const Meeting = mongoose.model("Meeting", meetingSchema);
export default { Meeting };
