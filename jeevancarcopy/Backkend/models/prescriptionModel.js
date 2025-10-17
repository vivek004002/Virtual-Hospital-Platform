const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "patientRegister",
    },
    appointId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "appoint",
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    doctorName: {
      type: String,
      required: true,
    },
    phone: {
      type: Number,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },
    naam: {
      type: String,
      required: true,
    },

    cheifComplaint: {
      type: String,
      required: true,
    },

    procedureConducteds: [
      {
        procedureConducted: {
          type: String,
          required: true,
        },
      },
    ],
    diagnosiss: [
      {
        diagnosis: {
          type: String,
          required: true,
        },
      },
    ],
    labTests: [
      {
        labTest: {
          type: String,
          required: true,
        },
      },
    ],
    advices: [
      {
        advice: {
          type: String,
          required: true,
        },
      },
    ],
    problemcat: {
      type: String,
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    medicines: [
      {
        medName: {
          type: String,
          required: true,
        },
        formulation_type: {
          type: String,
          required: true,
        },
        dosage: {
          type: Number,
        },
        duration: {
          type: Number,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        timing: {
          type: String,
        },
      },
    ],

    createdAt: {
      type: Date,
      default: Date.now(),
    },
  },
  { timestamps: true }
);

const prescription = mongoose.model("prescription", prescriptionSchema);
module.exports = prescription;
