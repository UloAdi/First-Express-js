const UserModels = require("../models/UserModels");
const bcrypt = require("bcryptjs");
const RegisterNewUser = async (req, res) => {
  const { password, firstName, lastName, email, phoneNumber } = req.body;
  try {
    //// to check if user exist in our db under task collection
    if (!email || !firstName || !lastName) {
      return res.status(511).json({
        message: "First Name, Email or Last Name are required",
      });
    }

    const userExist = await UserModels.findOne({
      email,
    });
    if (userExist) {
      return res.status(405).json({
        message: "Email Already Exists",
      });
    }

    ///// to create a new user
    const createNewUser = new UserModels({
      password,
      firstName,
      lastName,
      email,
      phoneNumber,
    });

    /// we are saving the everything thing is the req.body to the db
    const userResult = await createNewUser.save();

    /////where am returning the data if successful
    // res.status(200).json(taskResult);
    //  or this
    //where am returning the data if successful
    res.status(200).json({
      _id: userResult._id,
      firstName: userResult.firstName,
      lastName: userResult.lastName,
      email: userResult.email,
      phoneNumber: userResult.phoneNumber,
      password: userResult.password,
    });
  } catch (error) {
    ///where am hangling my server error message
    res.status(404).json({
      message: "internal server error",
    });
  }
};

const GetAllUsers = async (req, res) => {
  try {
    const result = await UserModels.find().sort({ createdAt: -1 });
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({
      message: "Failed to fetch data",
    });
  }
};

const GetSingleUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UserModels.findById(id);
    if (!user) {
      return res.status(406).json({
        message: "User Id not found",
      });
    }
    res.json(user);
  } catch (error) {
    console.log(error);
  }
};
const UpdateSingleUser = async (req, res) => {
  const { id } = req.params;
  const { password, firstName, lastName, email, phoneNumber } = req.body;
  try {
    const user = await UserModels.findById(id);
    if (!user) {
      return res.status(406).json({
        message: "User Id not found",
      });
    } else {
      user.firstName = firstName || user.firstName;
      user.lastName = lastName || user.lastName;
      user.email = email || user.email;
      user.phoneNumber = phoneNumber || user.phoneNumber;
      user.password = password || user.password;
    }
    await user.save();
    res.json(user);
  } catch (error) {
    console.log(error);
  }
};
const DeleteSingleUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UserModels.findByIdAndDelete(id);
    if (!user) {
      return res.status(406).json({
        message: "User Id not found",
      });
    }
    res.json({
      message: "User Id deleted successfully",
    });
  } catch (error) {
    console.log(error);
  }
};

const Login = async (req, res) => {
  const { email, password } = req.body;
  try {
    //// to check if task exist in our db under task collection

    const checkUser = await UserModels.findOne({
      email,
    });
    if (!checkUser) {
      return res.status(405).json({
        message: "Invalid User",
      });
    }
    const validPassword = await bcrypt.compare(password, checkUser.password);
    if (!validPassword) {
      return res.json({
        message: "Invalid password",
      });
    }

    /// we are saving the everything thing is the req.body to the db
    const userResult = checkUser;

    /////where I am returning the data if successful
    // res.status(200).json(taskResult);
    //  or this
    //where I am returning the data if successful
    res.status(200).json({
      _id: userResult._id,
      email: userResult.email,
      firstName: userResult.firstName,
      lastName: userResult.lastName,
      email: userResult.email,
      phoneNumber: userResult.phoneNumber,
      password: userResult.password,
    });
  } catch (error) {
    ///where am hangling my server error message
    res.status(404).json({
      message: "Failed to send data",
    });
  }
};

module.exports = {
  RegisterNewUser,
  GetAllUsers,
  GetSingleUser,
  UpdateSingleUser,
  DeleteSingleUser,
  Login,
};
