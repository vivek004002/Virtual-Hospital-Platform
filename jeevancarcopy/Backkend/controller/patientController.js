const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middleware/catchAsyncError");
const ApiFeatures = require("../utils/apiFeatures");
const patientRegister = require("../models/patientRegisterModel");
const Appointment = require("../models/appointModel");
const Prescription = require("../models/prescriptionModel");
const Invoice = require("../models/invoiceModel");
const dayjs = require("dayjs");
const moment = require("moment");
dayjs().format();

exports.newPatientRegister = catchAsyncErrors(async (req, res, next) => {
  const {
    name,
    email,
    phone,
    age,
    address,
    city,
    state,
    gender,
    medicalHistory,
    isAyushman,
    ayushman,
    drugHistory,
    anydrugHistory,
    anyallergy,
    allergyHistory,
    anysurgery,
    surgeryHistory,
  } = req.body;

  const lowerName = name.toLowerCase();
  const trim = lowerName.trim();
  const naam = trim.split(" ").join("");

  const patientExist = await patientRegister.findOne({
    phone: phone,
    naam: naam,
  });
  if (patientExist) {
    return next(new ErrorHandler("User already Exist", 400));
  }
  if (phone.toString().length != 10) {
    return next(new ErrorHandler("Invalid Number", 400));
  }

  const newPatient = await patientRegister.create({
    name,
    naam,
    email,
    phone,
    age,
    address,
    city,
    state,
    gender,
    isAyushman,
    ayushman,
    medicalHistory,
    drugHistory,
    anydrugHistory,
    anyallergy,
    allergyHistory,
    anysurgery,
    surgeryHistory,
  });

  res.status(201).json({
    success: true,
    newPatient,
  });
});

exports.getRegisteredPatient = catchAsyncErrors(async (req, res) => {
  const registeredPatientCount = await patientRegister.countDocuments();
  const registeredPatient = await patientRegister.find();
  res.status(200).json({
    success: true,
    registeredPatient,
    registeredPatientCount,
  });
});

exports.newPatientAppointment = catchAsyncErrors(async (req, res, next) => {
  const { name, phone, age, problemCategory, problemDuration, doctorId } =
    req.body;
  let code = "AM@" + Math.floor(1000 + Math.random() * 1000);
  const lowerName = name.toLowerCase();
  const trim = lowerName.trim();
  const naam = trim.split(" ").join("");
  const patientExist = await patientRegister.findOne({
    phone: phone,
    naam: naam,
  });

  if (!patientExist) {
    return next(new ErrorHandler("User not Found", 404));
  }

  // Validate doctor if provided
  if (doctorId) {
    const User = require("../models/userModel");
    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.type !== "doctor") {
      return next(new ErrorHandler("Invalid doctor selected", 400));
    }
  }

  const patient = await Appointment.create({
    name,
    naam,
    phone,
    age,
    problemCategory,
    problemDuration,
    patientId: patientExist._id,
    managerId: req.user._id,
    doctorId: doctorId || null,
    code,
  });
  patientExist.appointId.unshift(patient._id);
  await patientExist.save();

  res.status(201).json({
    success: true,
    patient,
  });
});

exports.getAppointedPatient = catchAsyncErrors(async (req, res) => {
  const resultPerPage = 10;
  const start = dayjs().startOf("day");
  const end = dayjs().endOf("day");

  // Build query filter based on user type
  const queryFilter = {
    createdAt: { $gt: start, $lt: end },
    checked: "false",
  };

  // If user is a manager, only show their appointments
  const User = require("../models/userModel");
  const currentUser = await User.findById(req.user._id);
  if (currentUser && currentUser.type === "manager") {
    queryFilter.managerId = req.user._id;
  }

  const apiFeature = new ApiFeatures(
    Appointment.find(queryFilter).populate(
      "doctorId",
      "name specialty appointmentCharge"
    ),
    req.query
  )
    .search()
    .filter();

  const appointedPatientCount = await Appointment.countDocuments(queryFilter);

  let appointedPatients = await apiFeature.query;

  let filterAppointedPatientCount = appointedPatients.length;
  apiFeature.pagination(resultPerPage);
  appointedPatients = await apiFeature.query.clone();

  res.status(200).json({
    success: true,
    appointedPatientCount,
    appointedPatients,
    filterAppointedPatientCount,

    resultPerPage,
  });
});

exports.getTodayAppointedPatient = catchAsyncErrors(async (req, res) => {
  const start = dayjs().startOf("day");
  const end = dayjs().endOf("day");

  // Build query filter based on user type
  const queryFilter = {
    createdAt: { $gt: start, $lt: end },
  };

  // If user is a manager, only show their appointments
  const User = require("../models/userModel");
  const currentUser = await User.findById(req.user._id);
  if (currentUser && currentUser.type === "manager") {
    queryFilter.managerId = req.user._id;
  }

  const apiFeature = new ApiFeatures(
    Appointment.find(queryFilter).populate(
      "doctorId",
      "name specialty appointmentCharge"
    ),
    req.query
  )
    .search()
    .filter();

  let appointedPatients = await apiFeature.query;

  let filterAppointedPatientCount = appointedPatients.length;
  appointedPatients = await apiFeature.query.clone();

  res.status(200).json({
    success: true,
    appointedPatients,
    filterAppointedPatientCount,
  });
});

exports.getAppointedPatientDetail = catchAsyncErrors(async (req, res) => {
  const start = dayjs().startOf("day");
  const end = dayjs().endOf("day");

  // Build query filter
  const queryFilter = {
    createdAt: { $gt: start, $lt: end },
    _id: req.params.id,
  };

  // If user is a manager, only show their appointments
  const User = require("../models/userModel");
  const currentUser = await User.findById(req.user._id);
  if (currentUser && currentUser.type === "manager") {
    queryFilter.managerId = req.user._id;
  }

  let appointedPatient = await Appointment.findOne(queryFilter).populate(
    "managerId"
  );

  res.status(200).json({
    success: true,
    appointedPatient,
  });
});

exports.getPatientDetails = catchAsyncErrors(async (req, res) => {
  const start = dayjs().startOf("day");
  const end = dayjs().endOf("day");

  // Build query filter
  const queryFilter = {
    createdAt: { $gt: start, $lt: end },
    checked: "false",
    _id: req.params.id,
  };

  // If user is a manager, only show their appointments
  const User = require("../models/userModel");
  const currentUser = await User.findById(req.user._id);
  if (currentUser && currentUser.type === "manager") {
    queryFilter.managerId = req.user._id;
  }

  let appointedPatient = await Appointment.findOne(queryFilter);

  if (!appointedPatient) {
    return res.status(404).json({
      success: false,
      message: "Appointment not found or access denied",
    });
  }

  const patientDetail = await patientRegister
    .findOne({
      _id: appointedPatient.patientId,
    })
    .populate("prescId");

  const totalPresc = await Prescription.find({
    _id: {
      $in: patientDetail.prescId,
    },
  });
  const totalInvoice = await Invoice.find({
    _id: {
      $in: patientDetail.invoiceId,
    },
  });
  const totalAppoint = await Appointment.find({
    _id: {
      $in: patientDetail.appointId,
    },
  });

  res.status(200).json({
    success: true,
    patientDetail,
    totalAppoint,
    totalPresc,
    totalInvoice,
  });
});

exports.getPatientRegisteredDetails = catchAsyncErrors(async (req, res) => {
  let patientDetail = await patientRegister.findOne({ _id: req.params.id });

  const totalPresc = await Prescription.find({
    _id: {
      $in: patientDetail.prescId,
    },
  });
  const totalInvoice = await Invoice.find({
    _id: {
      $in: patientDetail.invoiceId,
    },
  });

  res.status(200).json({
    success: true,
    patientDetail,
    totalPresc,
    totalInvoice,
  });
});

exports.searchRegisteredPatient = catchAsyncErrors(async (req, res) => {
  const { phone, name } = req.body;

  // Constructing the query to search by phone or name
  let query = {};
  if (phone) {
    query.phone = phone;
  }
  if (name) {
    query.$or = [
      { name: { $regex: new RegExp(name, "i") } }, // Case-insensitive search for name
    ];
  }

  // Searching in the database
  let patientRegistered = await patientRegister.find(query);

  if (patientRegistered.length === 0) {
    return res.status(400).json({
      message: "No matching records found",
    });
  }

  let totalRegistered = patientRegistered.length;

  res.status(200).json({
    success: true,
    patientRegistered,
    totalRegistered,
  });
});

exports.createInvoice = catchAsyncErrors(async (req, res, next) => {
  const { name, phone, medicines } = req.body;

  const lowerName = name.toLowerCase();
  const trim = lowerName.trim();
  const naam = trim.split(" ").join("");

  medicines = JSON.parse(medicines);

  const registered = await patientRegister.findOne({
    phone: phone,
    naam: naam,
  });

  if (!registered) {
    return next(new ErrorHandler("User not Found", 404));
  }

  let totalAmount = 0;
  medicines.forEach((index, value) => {
    totalAmount = totalAmount + index.amount;
  });
  totalDiscount = totalAmount;
  Paid = totalAmount - totalDiscount;
  // Date = moment().format('MMMM Do YYYY, h:mm a')
  date = moment().format("LLL");

  const invoice = await Invoice.create({
    name,
    naam,
    phone,
    medicines,
    appointId: registered.appointId[0],
    totalAmount,
    totalDiscount,
    Paid,
    date,
  });

  registered.invoiceId.unshift(invoice._id);

  await registered.save();

  res.status(201).json({
    success: true,
    invoice,
  });
});

exports.getInvoice = catchAsyncErrors(async (req, res, next) => {
  const invoicedetail = await Invoice.findById(req.params.id);
  const patientDetail = await patientRegister.findById({
    _id: invoicedetail.patientId,
  });

  res.status(201).json({
    success: true,
    invoicedetail,
    patientDetail,
  });
});
