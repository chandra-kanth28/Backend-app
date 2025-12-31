const express = require("express");
const cors = require("cors");

const registrationRoutes = require("./routes/registration.routes");
const loginRoutes = require("./routes/login.routes");
const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/registrationpage", registrationRoutes);
app.use("/loginpage", loginRoutes);
app.use("/dashboard", dashboardRoutes);

app.listen(3000, () => console.log("Backend running on port 3000"));
