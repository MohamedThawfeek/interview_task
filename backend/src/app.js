require("dotenv/config");

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const { rateLimit } = require("express-rate-limit");
const Routes = require("./router");
const cookieParser = require("cookie-parser");
const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Origin",
      "X-Requested-With",
      "Content-Type",
      "Accept",
      "Authorization",
    ],
    optionsSuccessStatus: 204,
  }),
);

// Compression middleware
app.use(compression());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  standardHeaders: "draft-8", // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
});

app.use(limiter);

app.use("/v1/api", Routes);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get("/", async (req, res) => {
  try {
    res.status(200).json({
      message: "Welcome to the Order Dashboard backend API",
      version: "1.0.0",
    });
  } catch (error) {
    console.error("Failed to retrieve deployment data:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`,
    );
  });
  next();
});

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "API end point is not available.",
  });
});

// Keep parser and unexpected errors in the same JSON response format as the API.
app.use((error, req, res, next) => {
  console.error("Unhandled request error:", error);
  if (res.headersSent) return next(error);

  return res.status(error.status || 500).json({
    success: false,
    responseCode: error.status || 500,
    message:
      error.status === 400
        ? "Invalid JSON request body"
        : "Internal server error",
  });
});

module.exports = app;
