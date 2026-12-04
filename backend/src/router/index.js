const router = require("express").Router();

const product = require("./product");
const user = require("./user");
const role = require("./role");

router.use("/role", role);
router.use("/product", product);
router.use("/user", user);

module.exports = router;
