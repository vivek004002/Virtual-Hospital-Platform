const express = require("express");
const {
  createReceipt,
  getReceipt,
  getAllReceipts,
  getReceiptByAppointment,
} = require("../controller/receiptController");

const { isAuthenticatedUser, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

router
  .route("/receipt/create")
  .post(isAuthenticatedUser, authorizeRoles("manager"), createReceipt);

router.route("/receipts").get(isAuthenticatedUser, getAllReceipts);

router.route("/receipt/:id").get(isAuthenticatedUser, getReceipt);

router
  .route("/receipt/appointment/:appointmentId")
  .get(isAuthenticatedUser, getReceiptByAppointment);

module.exports = router;
