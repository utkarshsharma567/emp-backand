const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    phone: {
      type: String,
      required: true
    },
    profileImage:{
     type:String
    },
    department: {
      type: String,
      required: true
    },
    salary: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true // automatically adds createdAt & updatedAt
  }
);

const Employee = mongoose.model("Employee", employeeSchema);
module.exports = Employee;
