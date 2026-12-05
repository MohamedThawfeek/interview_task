const express = require("express");
const {
  RoleCreate,
  RoleDetails,
  Roles,
  RoleUpdate,
  RoleDelete,
  RoleList,
} = require("../../controller/role");
const { Authenticate } = require("../../middleware");
const { authorizeAccess } = require("../../middleware/role_check");

const router = express.Router();

router.post("/create", Authenticate, authorizeAccess("create"), RoleCreate);
router.get("/roles", Authenticate, authorizeAccess("view"), Roles);
router.get("/details/:id", Authenticate, authorizeAccess("view"), RoleDetails);
router.put("/update", Authenticate, authorizeAccess("edit"), RoleUpdate);
router.delete(
  "/delete/:id",
  Authenticate,
  authorizeAccess("delete"),
  RoleDelete,
);
router.get("/role-list", [Authenticate, authorizeAccess("view")], RoleList);

module.exports = router;
