const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;
const db = require("./utils/dbconnection");
const bookingRoutes = require("./routes/bookinguser.route");
const BookingUser = require("./models/bookinguser.model");

app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
  res.send("Hello from server");
});

app.use("/users", bookingRoutes);

db.sync({ alter: true })
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on ${port}`);
    });
  })
  .catch((err) => {
    console.log("Connection err:", err);
  });
