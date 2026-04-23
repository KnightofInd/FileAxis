const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./identity.model");

const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";

function toSafeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function createToken(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      role: user.role,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

async function registerUser(payload) {
  const { name, email, password, role } = payload;

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    const error = new Error("Email already registered");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: role || "user",
  });

  const token = createToken(user);

  return {
    token,
    user: toSafeUser(user),
  };
}

async function loginUser(payload) {
  const { email, password } = payload;

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  const token = createToken(user);

  return {
    token,
    user: toSafeUser(user),
  };
}

module.exports = {
  registerUser,
  loginUser,
  toSafeUser,
};
