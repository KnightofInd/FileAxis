const express = require("express");
const identityRouter = require("../../core/identity/identity.routes");
const { authenticate } = require("../../shared/middleware/auth.middleware");
const { authorizeRoles } = require("../../shared/middleware/role.middleware");

const apiRouter = express.Router();

apiRouter.get("/health", (req, res) => {
  return res.status(200).json({ status: "ok" });
});

apiRouter.use("/auth", identityRouter);

apiRouter.get("/protected", authenticate, (req, res) => {
  return res.status(200).json({
    message: "Protected route works",
    user: {
      id: req.user._id,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

apiRouter.get("/admin-only", authenticate, authorizeRoles("admin"), (req, res) => {
  return res.status(200).json({
    message: "Admin route works",
  });
});

module.exports = apiRouter;
