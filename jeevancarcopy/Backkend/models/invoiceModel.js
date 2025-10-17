const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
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
    appointId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "appoint",
    },
    totalAmount: {
        type: Number,
        required: true,
    },
    totalDiscount: {
        type: Number,
        required: true,
    },
    Paid: {
        type: Number,
        required: true,
    },
    date: {
        type: String,
        required: true
    },

    medicines: [{
        description: {
            type: String,
            required: true,
        },
        quantity: {
            type: String,
            required: true,
        },
        unitprice: {
            type: String,
            required: true,
        },
        amount: {
            type: String,
            required: true,
        },
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    },
},
    { timestamps: true })


const Invoice = mongoose.model("Invoice", invoiceSchema);
module.exports = Invoice;