const app = require("./app");
const cors = require("cors");

app.use(
  cors({
    "Access-Control-Allow-Origin": "*",
    origin: "http://localhost:4000",
    methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

const connectDatabase = require("./config/database");
const dotenv = require("dotenv");

process.on("uncaughtException", (err) => {
  console.log(`Error: ${err.message}`);
  console.log(`Shutting down server due to uncaughtException`);
  process.exit(1);
});

//config
dotenv.config({ path: "./config/config.env" });

//conneting to database
connectDatabase();

console.log(process.env.PORT);

const server = app.listen(process.env.PORT, () => {
  console.log(`server is running on http://localhost:${process.env.PORT}`);
});

process.on("unhandledRejection", (err) => {
  console.log(`Error: ${err.message}`);
  console.log(`Shutting down server due to unHandled Promise Rejection`);

  server.close(() => {
    process.exit(1);
  });
});
