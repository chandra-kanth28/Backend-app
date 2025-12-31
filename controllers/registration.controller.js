const pool = require("../config/db");
const bcrypt = require("bcrypt");

exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query(
      "INSERT INTO registrations (name, email, password) VALUES ($1,$2,$3)",
      [name, email, hashedPassword]
    );
    res.json("Registration successful");
  } catch (err) {
    res.status(500).json("Error registering user");
  }
};
