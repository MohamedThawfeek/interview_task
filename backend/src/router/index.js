const router = require("express").Router();

const product = require("./product");
const user = require("./user");
const role = require("./role");
const dashboard = require("./dashboard");

router.use("/dashboard", dashboard);
router.use("/role", role);
router.use("/product", product);
router.use("/user", user);

module.exports = router;
