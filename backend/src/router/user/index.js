const express = require("express");
const {
  UserRegister,
  UserLogin,
  UserLogout,
  UserDetails,
  Users,
  UserUpdate,
  UserPasswordUpdate,
  UserDelete,
} = require("../../controller/auth");
const { Authenticate } = require("../../middleware");
const { authorizeAccess } = require("../../middleware/role_check");

const router = express.Router();

router.post("/login", UserLogin);
router.post(
  "/register",
  [Authenticate, authorizeAccess("create")],
  UserRegister,
);
router.post("/logout", [Authenticate], UserLogout);
router.get("/all-users", [Authenticate, authorizeAccess("view")], Users);
router.get(
  "/user-details",
  [Authenticate, authorizeAccess("view")],
  UserDetails,
);
router.put("/update", [Authenticate, authorizeAccess("edit")], UserUpdate);
router.put(
  "/update-password",
  [Authenticate, authorizeAccess("edit")],
  UserPasswordUpdate,
);
router.delete("/delete", [Authenticate, authorizeAccess("delete")], UserDelete);

module.exports = router;
