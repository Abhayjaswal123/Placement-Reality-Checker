import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import Session from "../models/session.model.js";
import config from "../config/config.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
  getRefreshTokenExpiryMs,
} from "../utils/generate.token.js";

const COOKIE_NAME = "refreshToken";

// Set httpOnly refresh token cookie
const setRefreshCookie = (res, token) => {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: config.nodeEnv === "production",
    sameSite: "lax",
    maxAge: getRefreshTokenExpiryMs(),
    path: "/",
  });
};

// Clear refresh token cookie
const clearRefreshCookie = (res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: config.nodeEnv === "production",
    sameSite: "lax",
    path: "/",
  });
};

// Create session and return tokens
const createSessionAndTokens = async (req, res, accountData) => {
  const { accountType, userId, adminEmail, email, name } = accountData;

  const payload =
    accountType === "admin"
      ? { id: "admin", email: adminEmail, accountType: "admin" }
      : { id: userId, email, accountType: "user" };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  await Session.create({
    userId: accountType === "user" ? userId : null,
    accountType,
    adminEmail: accountType === "admin" ? adminEmail : null,
    refreshTokenHash: hashRefreshToken(refreshToken),
    userAgent: req.headers["user-agent"] || "",
    ipAddress: req.ip || req.socket?.remoteAddress || "",
    expiresAt: new Date(Date.now() + getRefreshTokenExpiryMs()),
  });

  setRefreshCookie(res, refreshToken);

  return {
    accessToken,
    user:
      accountType === "admin"
        ? { email: adminEmail, name: "Admin", accountType: "admin" }
        : {
            _id: userId,
            name,
            email,
            isPlacedVerified: accountData.isPlacedVerified,
            verificationStatus: accountData.verificationStatus,
            accountType: "user",
          },
  };
};

// POST /api/auth/register
export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Please provide name, email, and password",
      data: null,
    });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({
      success: false,
      message: "Email already registered",
      data: null,
    });
  }

  const user = await User.create({ name, email, password });

  const tokens = await createSessionAndTokens(req, res, {
    accountType: "user",
    userId: user._id,
    email: user.email,
    name: user.name,
    isPlacedVerified: user.isPlacedVerified,
    verificationStatus: user.verificationStatus,
  });

  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: tokens,
  });
});

// POST /api/auth/login — handles both student and admin
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Please provide email and password",
      data: null,
    });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const normalizedPassword = String(password);

  // Admin login via .env credentials
  if (
    config.adminEmail &&
    config.adminPassword &&
    normalizedEmail === config.adminEmail &&
    normalizedPassword === config.adminPassword
  ) {
    const tokens = await createSessionAndTokens(req, res, {
      accountType: "admin",
      adminEmail: config.adminEmail,
    });

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      data: tokens,
    });
  }

  const user = await User.findOne({ email: normalizedEmail }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
      data: null,
    });
  }

  const tokens = await createSessionAndTokens(req, res, {
    accountType: "user",
    userId: user._id,
    email: user.email,
    name: user.name,
    isPlacedVerified: user.isPlacedVerified,
    verificationStatus: user.verificationStatus,
  });

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: tokens,
  });
});

// POST /api/auth/logout
export const logout = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies[COOKIE_NAME];

  if (refreshToken) {
    const tokenHash = hashRefreshToken(refreshToken);
    await Session.updateMany(
      { refreshTokenHash: tokenHash, isValid: true },
      { isValid: false }
    );
  }

  clearRefreshCookie(res);

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
    data: null,
  });
});

// POST /api/auth/refresh-token — rotates refresh token
export const refreshToken = asyncHandler(async (req, res) => {
  const oldRefreshToken = req.cookies[COOKIE_NAME];

  if (!oldRefreshToken) {
    return res.status(401).json({
      success: false,
      message: "Refresh token not found",
      data: null,
    });
  }

  let decoded;
  try {
    decoded = jwt.verify(oldRefreshToken, config.refreshTokenSecret);
  } catch {
    clearRefreshCookie(res);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired refresh token",
      data: null,
    });
  }

  const oldHash = hashRefreshToken(oldRefreshToken);
  const session = await Session.findOne({
    refreshTokenHash: oldHash,
    isValid: true,
  });

  if (!session) {
    clearRefreshCookie(res);
    return res.status(401).json({
      success: false,
      message: "Session not found or already invalidated",
      data: null,
    });
  }

  // Invalidate old session
  session.isValid = false;
  await session.save();

  let accountData;

  if (decoded.accountType === "admin") {
    accountData = {
      accountType: "admin",
      adminEmail: decoded.email,
    };
  } else {
    const user = await User.findById(decoded.id);
    if (!user) {
      clearRefreshCookie(res);
      return res.status(401).json({
        success: false,
        message: "User not found",
        data: null,
      });
    }
    accountData = {
      accountType: "user",
      userId: user._id,
      email: user.email,
      name: user.name,
      isPlacedVerified: user.isPlacedVerified,
      verificationStatus: user.verificationStatus,
    };
  }

  const tokens = await createSessionAndTokens(req, res, accountData);

  res.status(200).json({
    success: true,
    message: "Token refreshed",
    data: { accessToken: tokens.accessToken, user: tokens.user },
  });
});

// GET /api/auth/me
export const getMe = asyncHandler(async (req, res) => {
  if (req.user.accountType === "admin") {
    return res.status(200).json({
      success: true,
      message: "Profile fetched",
      data: {
        email: req.user.email,
        name: "Admin",
        accountType: "admin",
      },
    });
  }

  const user = await User.findById(req.user._id).select("-password");
  res.status(200).json({
    success: true,
    message: "Profile fetched",
    data: { ...user.toObject(), accountType: "user" },
  });
});
