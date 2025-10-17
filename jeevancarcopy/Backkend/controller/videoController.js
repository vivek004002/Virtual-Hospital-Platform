const Appointment = require("../models/appointModel");
const Prescription = require("../models/prescriptionModel");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middleware/catchAsyncError");
const patientRegister = require("../models/patientRegisterModel");
const dayjs = require("dayjs");
const moment = require("moment");
dayjs().format();

exports.createPrescription = catchAsyncErrors(async (req, res, next) => {
  const {
    id,
    doctorName,
    cheifComplaint,
    name,
    procedureConducted,
    phone,
    diagnosis,
    labTest,
    advice,
    medicine,
  } = req.body;

  let medicines = await JSON.parse(JSON.stringify(medicine));
  let advices = await JSON.parse(JSON.stringify(advice));
  let labTests = await JSON.parse(JSON.stringify(labTest));
  let procedureConducteds = await JSON.parse(
    JSON.stringify(procedureConducted)
  );
  let diagnosiss = await JSON.parse(JSON.stringify(diagnosis));
  // json.parse(medicine)

  const lowerName = name.toLowerCase();
  const trim = lowerName.trim();
  const naam = trim.split(" ").join("");

  const registered = await patientRegister.findOne({
    phone: phone,
    naam: naam,
  });
  const appointed = await Appointment.find({ phone: phone, naam: naam });

  if (!registered) {
    return next(new ErrorHandler("User not Found", 404));
  }
  if (!appointed) {
    return next(new ErrorHandler("User not Appointed", 404));
  }
  console.log(appointed[appointed.length - 1]);

  if (appointed[appointed.length - 1].prescriptionId != null) {
    return next(new ErrorHandler("Prescription Already Submitted", 404));
  }

  date = moment().format("LLL");

  const review = {
    doctorName,
    phone,
    name,
    naam,
    cheifComplaint,
    procedureConducteds,
    medicines,
    problemcat: appointed[appointed.length - 1].problemCategory,
    code: appointed[appointed.length - 1].code,
    patientId: registered._id,
    appointId: appointed[appointed.length - 1]._id,
    doctorId: id,
    date,
    diagnosiss,
    labTests,
    advices,
  };

  const prescription = await Prescription.create(review);
  appointed[appointed.length - 1].checked = "True";
  appointed[appointed.length - 1].videoCall = "Completed";
  appointed[appointed.length - 1].prescriptionId = prescription._id;
  await appointed[appointed.length - 1].save();

  registered.prescId.unshift(prescription._id);

  await registered.save();
  res.status(201).json({
    success: true,
    prescription,
  });
});

exports.videoCallStatus = catchAsyncErrors(async (req, res, next) => {
  const { status, id } = req.body;

  const patientDetail = await Appointment.findByIdAndUpdate(
    id,
    {
      videoCall: status,
    },
    { new: true }
  );

  res.status(200).json({
    success: true,
    patientDetail,
  });
});

exports.getPrescriptionDetail = catchAsyncErrors(async (req, res, next) => {
  const prescriptiondetail = await Prescription.findById({
    _id: req.params.id,
  }).populate("doctorId");
  const patientDetail = await patientRegister.findById({
    _id: prescriptiondetail.patientId,
  });
  // setTimeout(() => {
  //   res.status(200).json({
  //     success: true,
  //     prescriptiondetail,
  //     patientDetail,
  //   });
  // }, 5000);
  res.status(200).json({
    success: true,
    prescriptiondetail,
    patientDetail,
  });
});
