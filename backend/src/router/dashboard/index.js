const express = require("express");
const { DashboardSummary } = require("../../controller/dashboard");
const { Authenticate } = require("../../middleware");
const { authorizeAccess } = require("../../middleware/role_check");

const router = express.Router();

router.get(
  "/summary",
  Authenticate,
  authorizeAccess("view"),
  DashboardSummary,
);

module.exports = router;
