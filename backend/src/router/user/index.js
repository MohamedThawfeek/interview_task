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
  Authentication,
  UserList,
  CurrentUserUpdate,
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
router.get("/logout", [Authenticate], UserLogout);
router.get("/all-users", [Authenticate, authorizeAccess("view")], Users);
router.get(
  "/user-details",
  [Authenticate, authorizeAccess("view")],
  UserDetails,
);
router.get(
  "/details/:id",
  [Authenticate, authorizeAccess("view")],
  UserDetails,
);
router.put("/update", [Authenticate, authorizeAccess("edit")], UserUpdate);
router.put("/update/:id", [Authenticate, authorizeAccess("edit")], UserUpdate);
router.put(
  "/update-password",
  [Authenticate, authorizeAccess("edit")],
  UserPasswordUpdate,
);
router.delete(
  "/delete/:id",
  [Authenticate, authorizeAccess("delete")],
  UserDelete,
);
router.get("/auth-check", [Authenticate], Authentication);
router.get("/user-list", [Authenticate, authorizeAccess("view")], UserList);
router.put("/update-current-user", [Authenticate], CurrentUserUpdate);

module.exports = router;
