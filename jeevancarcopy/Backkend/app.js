const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const fileUpload = require("express-fileupload");
const cors = require("cors");

const errorMiddleware = require("./middleware/error.js");

app.use(express.json());

app.use(
  cors({
    "Access-Control-Allow-Origin": "*", // Specify the allowed headers
    origin: [
      "https://apiero-64v7.vercel.app",
      "http://localhost:5173",
      "http://192.168.80.4:5173",
    ],
    methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
    // allowedHeaders: ["Content-Type", "Authorization"], // Specify the allowed headers
    credentials: true,
  })
);

app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(fileUpload());

const user = require("./routes/userRoute");
const patient = require("./routes/patientRoutes.js");
const others = require("./routes/otherRoute.js");
const receipt = require("./routes/receiptRoute.js");

app.use("/api/user", user);
app.use("/api/patient", patient);
app.use("/api/other", others);
app.use("/api", receipt);

app.use(errorMiddleware);

module.exports = app;
