const pool = require("../config/db");
const bcrypt = require("bcrypt");

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query(
      "SELECT * FROM registrations WHERE email=$1",
      [email]
    );
    if (result.rows.length === 0) return res.status(400).json("User not found");

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json("Incorrect password");

    res.json("Login successful");
  } catch (err) {
    res.status(500).json("Error logging in");
  }
};
