const jwt = require("jsonwebtoken");

const login = (req, res) => {
  const { username, password } = req.body;

  const adminUsername = process.env.ADMIN_USERNAME || "admin";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin";

  if (username === adminUsername && password === adminPassword) {
    const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET || "fallback_secret", {
      expiresIn: "1d",
    });

    return res.status(200).json({
      message: "Login successful",
      token,
    });
  } else {
    return res.status(401).json({ message: "Invalid credentials" });
  }
};

module.exports = {
  login,
};
