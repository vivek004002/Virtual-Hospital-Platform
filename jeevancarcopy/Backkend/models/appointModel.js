const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    naam: {
      type: String,
      required: true,
    },
    phone: {
      type: Number,
      required: true,
    },
    age: {
      type: String,
      required: true,
    },

    problemCategory: {
      type: String,
      required: true,
    },
    problemDuration: {
      type: String,
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "patientRegister",
    },
    managerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    prescriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "prescription",
      default: null,
    },
    receiptId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Receipt",
      default: null,
    },
    checked: {
      type: String,
      default: "false",
    },

    videoCall: {
      type: String,
      default: "Join",
    },
  },
  { timestamps: true }
);

const Appointment = mongoose.model("appoint", patientSchema);
module.exports = Appointment;
