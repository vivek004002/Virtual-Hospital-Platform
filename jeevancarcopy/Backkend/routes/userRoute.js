const express = require("express");
const {
  registerUser,
  loginUser,
  logout,
  getUserDetails,
  getDashboardStats,
  getAllDoctors,
  getDoctorsBySpecialty,
  updateDoctor,
  getAllManagers,
  updateManager,
} = require("../controller/userController");

const { isAuthenticatedUser, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").get(logout);
router.route("/me").get(isAuthenticatedUser, getUserDetails);
router.route("/dashboard/stats").get(isAuthenticatedUser, getDashboardStats);
router.route("/doctors").get(isAuthenticatedUser, getAllDoctors);
router
  .route("/doctors/specialty/:specialty")
  .get(isAuthenticatedUser, getDoctorsBySpecialty);
router
  .route("/doctor/:id")
  .put(isAuthenticatedUser, authorizeRoles("manager"), updateDoctor);
router.route("/managers").get(isAuthenticatedUser, getAllManagers);
router
  .route("/manager/:id")
  .put(isAuthenticatedUser, authorizeRoles("manager"), updateManager);

module.exports = router;
