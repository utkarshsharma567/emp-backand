const Employee = require("../Models/EmployeModel");

; // your Employee model

const getAllemployee = async (req, resp) => {
  try {
  let {page,limit,search} = req.query;
  page = parseInt(page) || 1;
  limit = parseInt(limit) || 5;

  const skip = ( page - 1) * limit;
  //page = 1 => (1-1)*5 = 0 skip


//🔹 Search karte time hamesha page = 1 rakho (frontend se)
 let searchCriteria = {};//saare employees

if (search && search.trim()) {
  searchCriteria = {
    name: new RegExp(search.trim(), "i")//RegExp(search, "i") → name ke andar search
  };//"i" → capital / small letter ka farq nahi
}


    
 const totalEmployees = await Employee.countDocuments(searchCriteria)
    const employees = await Employee.find(searchCriteria).
    skip(skip)
    .limit(limit)
    .sort({updatedAt:-1})

    const totalPages = Math.ceil(totalEmployees / limit)
    resp.status(200).json({
      success: true,
      message: "Fetched all employee",
      data: {
        employees:employees,
        pagination:{
          totalEmployees,
          currentPage:page,
          totalPages,
          pageSize:limit
        }
      },
    });

  } catch (error) {
    console.error("Error fetching employee:", error);

    resp.status(500).json({
      success: false,
      message: "Failed to fetch employee",
      error: error.message,
    });
  }
};
 

const updateemployee = async (req, resp) => {
  try {
    const { name, phone, email, salary, department } = req.body;
    const { id } = req.params;

    const updateData = {
      name,
      phone,
      email,
      salary,
      department,
      updatedAt: new Date(),
    };//updateData ek object hai jisme hum wo saara data rakh rahe hain jo database me update karna hai

    if (req.file) {//image aayi hai ya nahi
      updateData.profileImage = req.file.path;
    }//profileImage → sirf tab update hogi jab new image aaye

    const updateEmployee = await Employee.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true, // ✅ important
      }
    );

    if (!updateEmployee) {
      return resp.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    resp.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: updateEmployee,
    });

  } catch (error) {
    console.error("Error updating employee:", error);

    resp.status(500).json({
      success: false,
      message: "Failed to update employee",
      error: error.message,
    });
  }
};

const getemployeebyid = async (req, resp) => {
  try {
    const { id } = req.params;

    const details = await Employee.findById(id);

    if (!details) {
      return resp.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    resp.status(200).json({
      success: true,
      message: "Get employee details successfully",
      data: details,
    });

  } catch (error) {
    console.error("Error fetching employee:", error);

    resp.status(500).json({
      success: false,
      message: "Failed to fetch employee",
      error: error.message,
    });
  }
};

const deleteemployee = async (req, resp) => {
  try {
    const { id } = req.params;

    const deletedEmployee = await Employee.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return resp.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    resp.status(200).json({
      success: true,
      message: "Employee deleted successfully",
      data: deletedEmployee,
    });

  } catch (error) {
    console.error("Error deleting employee:", error);

    resp.status(500).json({
      success: false,
      message: "Error in employee delete",
      error: error.message,
    });
  }
};

  

const employeeCreate = async (req, res) => {
  try {
    const body = req.body;
    body.profileImage = req.file ? req.file.path : null;
    body.salary = Number(body.salary);

    // Check for duplicate email
    const existingEmployee = await Employee.findOne({ email: body.email });
    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        message: "Employee with this email already exists",
      });
    }

    const emp = new Employee(body);
    await emp.save();

    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: emp,
    });
  } catch (error) {
    console.error("Error creating employee:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create employee",
      error: error.message,
    });
  }
};




module.exports =  {getAllemployee,employeeCreate,getemployeebyid,deleteemployee,updateemployee};