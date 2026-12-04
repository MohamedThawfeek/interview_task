const express = require("express");
const {
  RoleCreate,
  Roles,
  RoleUpdate,
  RoleDelete,
} = require("../../controller/role");
const { Authenticate } = require("../../middleware");
const { authorizeAccess } = require("../../middleware/role_check");

const router = express.Router();

router.post("/create", Authenticate, authorizeAccess("create"), RoleCreate);
router.get("/roles", Authenticate, authorizeAccess("view"), Roles);
router.put("/update", Authenticate, authorizeAccess("edit"), RoleUpdate);
router.delete("/delete", Authenticate, authorizeAccess("delete"), RoleDelete);

module.exports = router;
