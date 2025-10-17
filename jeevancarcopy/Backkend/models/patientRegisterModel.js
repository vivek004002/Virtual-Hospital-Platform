const mongoose = require("mongoose");

const patientregisterationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    naam: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      default: null,
    },
    phone: {
      type: Number,
      required: true,
    },
    age: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },

    medicalHistory: {
      type: String,
      required: true,
    },
    isAyushman: {
      type: String,
      default: "No",
    },
    ayushman: {
      type: String,
    },
    anydrugHistory: {
      type: String,
      default: "No",
    },
    drugHistory: {
      type: String,
    },
    anyallergy: {
      type: String,
      default: "No",
    },
    allergyHistory: {
      type: String,
    },

    anysurgery: {
      type: String,
      default: "No",
    },
    surgeryHistory: {
      type: String,
    },
    prescId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "prescription",
      },
    ],
    appointId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "appoint",
      },
    ],
    invoiceId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Invoice",
      },
    ],

    createdAt: {
      type: Date,
      default: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000), // from 18 jan  it is 20 sept
    },
  },
  { timestamps: true }
);

const patientRegister = mongoose.model(
  "patientRegister",
  patientregisterationSchema
);
module.exports = patientRegister;
