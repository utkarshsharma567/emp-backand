const express = require("express");
const mongoose = require("mongoose");
const cores = require("cors");
const Employeerouter = require("./Routes/EmployeRoute");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 4500;


// CORS middleware
app.use(cores());

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// DB connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log(" ✅ MongoDB connected"))
  .catch(err => console.error(" ❌ MongoDB error:", err));

  
  //teesting route
app.get("/", (req, res) => {
  res.send("Hello adarsh and diksha sharma");
});

//59:00 time to continue watchs
//routes define
app.use('/employee',Employeerouter)

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
