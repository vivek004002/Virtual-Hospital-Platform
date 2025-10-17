const mongoose = require("mongoose");

const appointInvoiceSchema = new mongoose.Schema({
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
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "patientRegister",
    },
    appointId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "appoint",
    },
    
    date: {
        type: String,
        required: true
    },

   
    createdAt: {
        type: Date,
        default: Date.now,
    },
},
    { timestamps: true })


const AppointInvoice = mongoose.model("AppointInvoice", appointInvoiceSchema);
module.exports = AppointInvoice;