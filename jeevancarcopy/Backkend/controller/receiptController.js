const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middleware/catchAsyncError");
const Receipt = require("../models/receiptModel");
const Appointment = require("../models/appointModel");
const User = require("../models/userModel");
const patientRegister = require("../models/patientRegisterModel");

// Generate receipt number
const generateReceiptNumber = () => {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `RCP-${timestamp}-${random}`;
};

// Create receipt for appointment
exports.createReceipt = catchAsyncErrors(async (req, res, next) => {
  const { appointmentId, doctorId, amountPaid } = req.body;

  // Get appointment details with populated fields
  const appointment = await Appointment.findById(appointmentId)
    .populate("patientId")
    .populate("doctorId")
    .populate("managerId");

  if (!appointment) {
    return next(new ErrorHandler("Appointment not found", 404));
  }

  // Check if receipt already exists
  if (appointment.receiptId) {
    return next(
      new ErrorHandler("Receipt already generated for this appointment", 400)
    );
  }

  // Get manager details (logged-in user)
  const manager = await User.findById(req.user._id);
  if (!manager || manager.type !== "manager") {
    return next(new ErrorHandler("Only managers can generate receipts", 403));
  }

  // Use doctor from appointment or from request body
  let doctor = null;
  let finalDoctorId = null;

  // Priority: 1. Doctor from request body, 2. Doctor assigned to appointment
  if (doctorId) {
    doctor = await User.findById(doctorId);
    finalDoctorId = doctorId;
  } else if (appointment.doctorId) {
    doctor = appointment.doctorId;
    finalDoctorId = appointment.doctorId._id;
  }

  // Get appointment charge from doctor or use default
  let appointmentCharge = 200; // Default charge
  if (doctor && doctor.type === "doctor" && doctor.appointmentCharge) {
    appointmentCharge = doctor.appointmentCharge;
  }

  // Calculate tax
  const taxRate = manager.taxRate || 0;
  const taxAmount = (appointmentCharge * taxRate) / 100;
  const totalAmount = appointmentCharge + taxAmount;

  // Validate payment
  if (amountPaid < totalAmount) {
    return next(
      new ErrorHandler(
        `Insufficient payment. Total amount: ₹${totalAmount}`,
        400
      )
    );
  }

  // Use dynamic data from appointment
  const patientName = appointment.name;
  const patientPhone = appointment.phone.toString();

  // Create receipt with dynamic appointment data
  const receipt = await Receipt.create({
    receiptNumber: generateReceiptNumber(),
    appointmentId: appointment._id,
    patientId: appointment.patientId?._id || appointment.patientId,
    managerId: manager._id,
    doctorId: finalDoctorId,
    patientName,
    patientPhone,
    appointmentCharge,
    taxRate,
    taxAmount,
    totalAmount,
    amountPaid,
    paymentMethod: "cash",
    paymentStatus: "paid",
  });

  // Update appointment with receipt ID
  appointment.receiptId = receipt._id;
  await appointment.save();

  // Populate receipt before sending response
  const populatedReceipt = await Receipt.findById(receipt._id)
    .populate("appointmentId")
    .populate("patientId")
    .populate("managerId", "name email phone")
    .populate("doctorId", "name specialty appointmentCharge");

  res.status(201).json({
    success: true,
    receipt: populatedReceipt,
    message: "Receipt generated successfully",
  });
});

// Get receipt by ID
exports.getReceipt = catchAsyncErrors(async (req, res, next) => {
  const receipt = await Receipt.findById(req.params.id)
    .populate("appointmentId")
    .populate("patientId")
    .populate("managerId", "name email phone")
    .populate("doctorId", "name specialty");

  if (!receipt) {
    return next(new ErrorHandler("Receipt not found", 404));
  }

  // Check if user is authorized to view this receipt
  const currentUser = await User.findById(req.user._id);
  if (
    currentUser.type === "manager" &&
    receipt.managerId._id.toString() !== req.user._id.toString()
  ) {
    return next(
      new ErrorHandler("You are not authorized to view this receipt", 403)
    );
  }

  res.status(200).json({
    success: true,
    receipt,
  });
});

// Get all receipts (with manager filtering)
exports.getAllReceipts = catchAsyncErrors(async (req, res, next) => {
  const currentUser = await User.findById(req.user._id);

  let query = {};
  // If user is a manager, only show their receipts
  if (currentUser && currentUser.type === "manager") {
    query.managerId = req.user._id;
  }

  const receipts = await Receipt.find(query)
    .populate("appointmentId")
    .populate("patientId", "name phone")
    .populate("managerId", "name")
    .populate("doctorId", "name specialty")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: receipts.length,
    receipts,
  });
});

// Get receipt by appointment ID
exports.getReceiptByAppointment = catchAsyncErrors(async (req, res, next) => {
  const receipt = await Receipt.findOne({
    appointmentId: req.params.appointmentId,
  })
    .populate("appointmentId")
    .populate("patientId")
    .populate("managerId", "name email phone")
    .populate("doctorId", "name specialty");

  if (!receipt) {
    return next(
      new ErrorHandler("Receipt not found for this appointment", 404)
    );
  }

  // Check if user is authorized to view this receipt
  const currentUser = await User.findById(req.user._id);
  if (
    currentUser.type === "manager" &&
    receipt.managerId._id.toString() !== req.user._id.toString()
  ) {
    return next(
      new ErrorHandler("You are not authorized to view this receipt", 403)
    );
  }

  res.status(200).json({
    success: true,
    receipt,
  });
});
