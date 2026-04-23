const express = require("express");
const { login, me, register } = require("./identity.controller");
const { authenticate } = require("../../shared/middleware/auth.middleware");

const identityRouter = express.Router();

identityRouter.post("/register", register);
identityRouter.post("/login", login);
identityRouter.get("/me", authenticate, me);

module.exports = identityRouter;
