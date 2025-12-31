const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

exports.validateRegistration = (req, res, next) => {
  const { name, email, password, confirmPassword } = req.body;

  if (!name || !email || !password || !confirmPassword)
    return res.status(400).json("All fields are required");

  if (!passwordRegex.test(password))
    return res.status(400).json(
      "Password must contain 1 capital letter, 1 number & min 8 characters"
    );

  if (password !== confirmPassword)
    return res.status(400).json("Passwords do not match");

  next();
};
