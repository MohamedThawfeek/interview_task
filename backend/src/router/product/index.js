const express = require("express");
const {
  ProductCreate,
  Products,
  ProductDetails,
  ProductUpdate,
  ProductDelete,
} = require("../../controller/products");
const { Authenticate } = require("../../middleware");
const { authorizeAccess } = require("../../middleware/role_check");

const router = express.Router();

router.post("/create", Authenticate, authorizeAccess("create"), ProductCreate);
router.put("/update", Authenticate, authorizeAccess("edit"), ProductUpdate);
router.delete("/delete", Authenticate, authorizeAccess("delete"), ProductDelete);
router.get("/products", Authenticate, authorizeAccess("view"), Products);
router.get("/details", Authenticate, authorizeAccess("view"), ProductDetails);

module.exports = router;
