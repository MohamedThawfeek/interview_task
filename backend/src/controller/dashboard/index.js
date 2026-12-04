const { getDashboardSummary } = require("../../handler/dashboard");

exports.DashboardSummary = async function (req, res) {
  try {
    const response = await getDashboardSummary();
    return res.status(response.responseCode).send(response);
  } catch (error) {
    return res.status(500).json({
      success: false,
      responseCode: 500,
      message: "Internal server error",
    });
  }
};
