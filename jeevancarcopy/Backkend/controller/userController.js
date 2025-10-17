const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middleware/catchAsyncError");
const sendToken = require("../utils/jwtToken");
const User = require("../models/userModel");
const crypto = require("crypto");

exports.registerUser = catchAsyncErrors(async (req, res, next) => {
  const {
    name,
    email,
    phone,
    address,
    dob,
    gender,
    qualification,
    password,
    type,
    opdTimings,
    appointmentCharge,
    taxRate,
  } = req.body;

  const userExist = await User.findOne({ email: email }, { phone: phone });

  if (userExist) {
    return next(new ErrorHandler("user already exist", 400));
  }

  if (phone.toString().length != 10) {
    return next(new ErrorHandler("Invalid Phone Number", 400));
  }

  const userData = {
    name,
    email,
    phone,
    address,
    dob,
    gender,
    qualification,
    password,
    avatar: {
      public_id: "sample",
      url: "sample",
    },
    type,
  };

  // Add appointment charge if provided (for doctors)
  if (appointmentCharge && type === "doctor") {
    userData.appointmentCharge = appointmentCharge;
  }

  // Add OPD timings and tax rate if provided (for managers)
  if (type === "manager") {
    if (opdTimings) {
      userData.opdTimings = opdTimings;
    }
    if (taxRate) {
      userData.taxRate = taxRate;
    }
  }

  const user = await User.create(userData);

  sendToken(user, 201, res);
});

exports.loginUser = catchAsyncErrors(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorHandler("Fill all details", 400));
  }

  const user = await User.findOne({ email }).select("+password");
  console.log(user);

  if (!user) {
    return next(new ErrorHandler("Invalid email or password", 401));
  }

  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    return next(new ErrorHandler("Invalid email or password", 401));
  }

  const token = await user.getJWTToken();

  const options = {
    expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    httpOnly: true,
  };

  res.status(200).cookie("token", token, options).json({
    success: true,
    user,
    token,
  });
});

exports.getUserDetails = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.user);

  res.status(200).json({
    success: true,
    user,
  });
});

//logout error
exports.logout = catchAsyncErrors(async (req, res, next) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
    httpOnly: true,
  });

  res.status(200).json({
    success: true,
    message: "Logged Out",
  });
});

// Get dashboard stats
exports.getDashboardStats = catchAsyncErrors(async (req, res, next) => {
  const Appointment = require("../models/appointModel");
  const dayjs = require("dayjs");

  // Get current user
  const currentUser = await User.findById(req.user);

  // Get registered doctors count
  const doctorCount = await User.countDocuments({ type: "doctor" });

  // Get current month start and end
  const monthStart = dayjs().startOf("month");
  const monthEnd = dayjs().endOf("month");

  // Build query filters based on user type
  const monthlyQueryFilter = {
    createdAt: { $gte: monthStart.toDate(), $lte: monthEnd.toDate() },
  };
  const todayQueryFilter = {
    createdAt: {
      $gte: dayjs().startOf("day").toDate(),
      $lte: dayjs().endOf("day").toDate(),
    },
  };

  // If user is a manager, only count their appointments
  if (currentUser && currentUser.type === "manager") {
    monthlyQueryFilter.managerId = req.user;
    todayQueryFilter.managerId = req.user;
  }

  // Get monthly appointments count
  const monthlyAppointments = await Appointment.countDocuments(
    monthlyQueryFilter
  );

  // Calculate monthly earnings (assuming 200 per appointment)
  const monthlyEarnings = monthlyAppointments * 200;

  // Get today's appointments
  const todayAppointments = await Appointment.countDocuments(todayQueryFilter);

  // Get current user's OPD timings if they are a manager
  let opdTimings = null;
  if (currentUser && currentUser.type === "manager" && currentUser.opdTimings) {
    opdTimings = currentUser.opdTimings;
  }

  res.status(200).json({
    success: true,
    stats: {
      doctorCount,
      monthlyEarnings,
      monthlyAppointments,
      todayAppointments,
      opdTimings,
    },
  });
});

// Get all doctors
exports.getAllDoctors = catchAsyncErrors(async (req, res, next) => {
  const doctors = await User.find({ type: "doctor" }).select("-password");

  res.status(200).json({
    success: true,
    doctors,
    count: doctors.length,
  });
});

// Get doctors by specialty
exports.getDoctorsBySpecialty = catchAsyncErrors(async (req, res, next) => {
  const { specialty } = req.params;

  const doctors = await User.find({
    type: "doctor",
    specialty: specialty,
  }).select("-password");

  res.status(200).json({
    success: true,
    doctors,
    count: doctors.length,
  });
});

// Update doctor information
exports.updateDoctor = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const updateData = req.body;

  // Don't allow password update through this endpoint
  delete updateData.password;

  const doctor = await User.findById(id);

  if (!doctor) {
    return next(new ErrorHandler("Doctor not found", 404));
  }

  if (doctor.type !== "doctor") {
    return next(new ErrorHandler("User is not a doctor", 400));
  }

  // Allow updating appointment charge
  if (updateData.appointmentCharge !== undefined) {
    if (updateData.appointmentCharge < 0) {
      return next(
        new ErrorHandler("Appointment charge cannot be negative", 400)
      );
    }
  }

  const updatedDoctor = await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).select("-password");

  res.status(200).json({
    success: true,
    doctor: updatedDoctor,
    message: "Doctor information updated successfully",
  });
});

// Get all managers
exports.getAllManagers = catchAsyncErrors(async (req, res, next) => {
  const managers = await User.find({ type: "manager" }).select("-password");

  res.status(200).json({
    success: true,
    managers,
    count: managers.length,
  });
});

// Update manager information
exports.updateManager = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const updateData = req.body;

  // Don't allow password update through this endpoint
  delete updateData.password;

  const manager = await User.findById(id);

  if (!manager) {
    return next(new ErrorHandler("Manager not found", 404));
  }

  if (manager.type !== "manager") {
    return next(new ErrorHandler("User is not a manager", 400));
  }

  // Validate tax rate if provided
  if (updateData.taxRate !== undefined) {
    if (updateData.taxRate < 0 || updateData.taxRate > 100) {
      return next(new ErrorHandler("Tax rate must be between 0 and 100", 400));
    }
  }

  const updatedManager = await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).select("-password");

  res.status(200).json({
    success: true,
    manager: updatedManager,
    message: "Manager information updated successfully",
  });
});
