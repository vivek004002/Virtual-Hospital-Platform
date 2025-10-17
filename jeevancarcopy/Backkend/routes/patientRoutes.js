const express = require("express");
const {
  newPatientRegister,
  newPatientAppointment,
  getRegisteredPatient,
  getAppointedPatient,
  getPatientDetails,
  getAppointedPatientDetail,
  searchRegisteredPatient,
  getTodayAppointedPatient,
  getPatientRegisteredDetails,
  createInvoice,
  getInvoice,
} = require("../controller/patientController");
const {
  getPrescriptionDetail,
  createPrescription,
  videoCallStatus,
} = require("../controller/videoController");

const { isAuthenticatedUser, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

router
  .route("/register")
  .post(isAuthenticatedUser, authorizeRoles("manager"), newPatientRegister)
  .get(isAuthenticatedUser, getRegisteredPatient);
router
  .route("/appointment")
  .post(isAuthenticatedUser, authorizeRoles("manager"), newPatientAppointment)
  .get(isAuthenticatedUser, getAppointedPatient);
router
  .route("/appointment/today")
  .get(isAuthenticatedUser, getTodayAppointedPatient);

router
  .route("/prescription")
  .post(isAuthenticatedUser, authorizeRoles("doctor"), createPrescription);
router.route("/videocall/status").post(isAuthenticatedUser, videoCallStatus);
router
  .route("/prescription-detail/:id")
  .get(isAuthenticatedUser, getPrescriptionDetail);

router
  .route("/appointed/:id")
  .get(isAuthenticatedUser, getAppointedPatientDetail);
router.route("/patientdetail/:id").get(isAuthenticatedUser, getPatientDetails);
router
  .route("/registereddetail/:id")
  .get(isAuthenticatedUser, getPatientRegisteredDetails);

router.route("/search").post(isAuthenticatedUser, searchRegisteredPatient);

router.route("/invoice/create").post(isAuthenticatedUser, createInvoice);
router.route("/invoice/:id").get(isAuthenticatedUser, getInvoice);

module.exports = router;
