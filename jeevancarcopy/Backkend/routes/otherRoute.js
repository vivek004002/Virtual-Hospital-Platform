const express = require("express");
const { newContact } = require("../controller/othersController");
const { isAuthenticatedUser, authorizeRoles } = require("../middleware/auth");

const router = express.Router()



router.route("/contact").post(newContact)


module.exports = router