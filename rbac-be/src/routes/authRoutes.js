const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const router = express.Router();

//
// SIGNUP
//
router.post("/signup", async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      role: userRole
    } = req.body;

    const existing = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users
      (name,email,password,role)
      VALUES($1,$2,$3,$4)
      RETURNING *`,
      [
        name,
        email,
        hashedPassword,
        userRole
      ]
    );

    res.status(201).json({
      message: "User created",
      user: result.rows[0]
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }
});

//
// LOGIN
//
router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const userResult =
      await pool.query(
        "SELECT * FROM users WHERE email=$1",
        [email]
      );

    if (userResult.rows.length === 0) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    const user = userResult.rows[0];

    const match =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!match) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "15m"
      }
    );

    res.json({
      token,
      role: user.role,
      name: user.name
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }
});

//
// EMPLOYEE ROUTE
//
router.get(
  "/employee",
  auth,
  role("employee"),
  async (req, res) => {

    res.json({
      message: "Employee Dashboard",
      user: req.user
    });

  }
);

//
// MANAGER ROUTE
//
router.get(
  "/manager",
  auth,
  role("manager"),
  async (req, res) => {

    res.json({
      message: "Manager Dashboard",
      user: req.user
    });

  }
);

module.exports = router;