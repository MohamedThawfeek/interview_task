const jwt = require("jsonwebtoken");
const { Prisma } = require("../prisma/prisma");

const AUTH_COOKIE_NAME = "accessToken";

const getCookie = (req, name) => {
  if (req.cookies?.[name]) {
    return req.cookies[name];
  }

  const cookieHeader = req.headers.cookie;

  if (!cookieHeader) {
    return null;
  }

  for (const cookie of cookieHeader.split(";")) {
    const [key, ...valueParts] = cookie.trim().split("=");

    if (key === name) {
      return decodeURIComponent(valueParts.join("="));
    }
  }

  return null;
};

exports.Authenticate = async (req, res, next) => {
  try {
    const token = getCookie(req, AUTH_COOKIE_NAME);

    if (!token) {
      return res.status(401).json({
        message: "Authentication cookie required",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined");
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);

    const user = await Prisma.user.findUnique({
      where: {
        id: payload.id,
        isActive: true,
      },
      select: {
        id: true,
        roleId: true,
        role: {
          select: {
            isActive: true,
            create_action: true,
            edit_action: true,
            view_action: true,
            delete_action: true,
          },
        },
      },
    });

    if (!user) {
      return res.status(403).json({
        message: "User profile not found",
      });
    }

    req.id = user.id;
    req.roleId = user.roleId;
    req.user = user;

    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        message: "Invalid or expired authentication cookie",
      });
    }

    return next(error);
  }
};
