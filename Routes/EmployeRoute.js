const express = require("express");
const {  employeeCreate, getAllemployee, getemployeebyid, deleteemployee, updateemployee } = require("../Controllers/EmployeController");
const { cloudinaryFileUploader } = require("../Middleweare/FileUploader");
const Employeerouter = express.Router();

Employeerouter.get("/getall", getAllemployee);          // GET handler
Employeerouter.post("/create",cloudinaryFileUploader.single('profileImage'), employeeCreate);   // POST handler
Employeerouter.get("/details/:id",getemployeebyid)
Employeerouter.delete('/delete/:id',deleteemployee)
Employeerouter.put('/update/:id',cloudinaryFileUploader.single('profileImage'),updateemployee)

module.exports = Employeerouter;
