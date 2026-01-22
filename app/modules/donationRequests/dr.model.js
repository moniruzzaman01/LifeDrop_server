import mongoose, { Schema } from "mongoose";
import { BLOOD_GROUPS, DONATION_REQ_STATUS } from "../../utils/constants.js";
import User from "../users/users.model.js";

const donationRequestSchema = new Schema(
  {
    bloodGroup: {
      type: String,
      required: true,
      enum: BLOOD_GROUPS,
    },
    patientName: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 0,
      max: 120,
    },
    reasonOfDonation: {
      type: String,
      required: true,
      trim: true,
    },
    division: {
      type: String,
      required: true,
      trim: true,
    },
    district: {
      type: String,
      required: true,
      trim: true,
    },
    upazila: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    hospitalName: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: DONATION_REQ_STATUS,
      default: DONATION_REQ_STATUS[0],
    },
    requester: {
      type: Schema.ObjectId,
      ref: User,
      required: true,
    },
    donor: {
      type: Schema.ObjectId,
      ref: User,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const DonationRequest =
  mongoose.models.DonationRequest ||
  mongoose.model("DonationRequest", donationRequestSchema);

export default DonationRequest;
