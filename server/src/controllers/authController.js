import User from "../models/User.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
  setAuthCookies,
  clearAuthCookies
} from "../utils/tokenUtils.js";
import jwt from "jsonwebtoken";

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  storeName: user.storeName,
  isApproved: user.isApproved,
  isBlocked: user.isBlocked
});

const createSession = async (user, res) => {
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  user.refreshToken = hashToken(refreshToken);
  await user.save({ validateBeforeSave: false });

  setAuthCookies(res, accessToken, refreshToken);
};

export const register = async (req, res) => {
  try {
    const { name, email, password, role, storeName } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters"
      });
    }

    if (role && !["buyer", "seller"].includes(role)) {
      return res.status(400).json({
        message: "Invalid registration role"
      });
    }

    if (role === "seller" && !storeName?.trim()) {
      return res.status(400).json({
        message: "Store name is required for sellers"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email is already registered"
      });
    }

    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
      role: role || "buyer",
      storeName: role === "seller" ? storeName : "",
      isApproved: role !== "seller"
    });

    await createSession(user, res);

    res.status(201).json({
      message: "Registration successful",
      user: publicUser(user)
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        message: "Your account is blocked"
      });
    }

    await createSession(user, res);

    res.json({
      message: "Login successful",
      user: publicUser(user)
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const refresh = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      return res.status(401).json({
        message: "Refresh token missing"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET
    );

    const user = await User.findById(decoded.id)
      .select("+refreshToken");

    if (
      !user ||
      user.isBlocked ||
      user.refreshToken !== hashToken(token)
    ) {
      clearAuthCookies(res);

      return res.status(401).json({
        message: "Invalid refresh token"
      });
    }

    await createSession(user, res);

    res.json({
      message: "Session refreshed",
      user: publicUser(user)
    });
  } catch {
    clearAuthCookies(res);

    res.status(401).json({
      message: "Refresh session expired"
    });
  }
};

export const logout = async (req, res) => {
  const token = req.cookies.refreshToken;

  if (token) {
    try {
      const decoded = jwt.verify(
        token,
        process.env.JWT_REFRESH_SECRET
      );

      await User.findByIdAndUpdate(decoded.id, {
        $unset: { refreshToken: 1 }
      });
    } catch {
      // Clear cookies even if the refresh token has expired.
    }
  }

  clearAuthCookies(res);

  res.json({
    message: "Logged out successfully"
  });
};

export const getMe = async (req, res) => {
  res.json({
    user: publicUser(req.user)
  });
};