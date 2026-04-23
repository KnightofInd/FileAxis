const { loginUser, registerUser, toSafeUser } = require("./identity.service");

function validateAuthPayload(payload, type) {
  const errors = [];

  if (type === "register" && !payload.name) {
    errors.push("name is required");
  }

  if (!payload.email) {
    errors.push("email is required");
  }

  if (!payload.password) {
    errors.push("password is required");
  }

  if (payload.password && payload.password.length < 6) {
    errors.push("password must be at least 6 characters");
  }

  return errors;
}

async function register(req, res, next) {
  try {
    const errors = validateAuthPayload(req.body, "register");
    if (errors.length > 0) {
      return res.status(400).json({ message: "Validation failed", errors });
    }

    const data = await registerUser(req.body);
    return res.status(201).json(data);
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const errors = validateAuthPayload(req.body, "login");
    if (errors.length > 0) {
      return res.status(400).json({ message: "Validation failed", errors });
    }

    const data = await loginUser(req.body);
    return res.status(200).json(data);
  } catch (error) {
    return next(error);
  }
}

async function me(req, res, next) {
  try {
    return res.status(200).json({ user: toSafeUser(req.user) });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  register,
  login,
  me,
};
