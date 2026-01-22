import {
  createAUserToDB,
  getAllUsersFromDB,
  getAUserFromDB,
  updateAnUserFromDB,
} from "./users.services.js";
import { validateUser } from "./users.validation.js";
import { StatusCodes } from "http-status-codes";

const createAUser = async (req, res) => {
  try {
    const userInfo = req.body;
    const validation = validateUser.safeParse(userInfo);
    if (!validation.success) {
      return res.status(StatusCodes.UNPROCESSABLE_ENTITY).json({
        success: false,
        error: "User validation failed!!!",
      });
    }

    const result = await createAUserToDB(userInfo);
    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "User created successfully!!!",
      data: result,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Something went wrong while creating an user!!!",
      error: error.message,
    });
  }
};
const getAllUsers = async (req, res) => {
  try {
    const searchParams = req.query;
    const result = await getAllUsersFromDB(searchParams);
    res.status(StatusCodes.OK).json({
      success: true,
      message: "All users fetched successfully!!!",
      data: result,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Something went wrong while fetching all users!!!",
      error: error.message,
    });
  }
};
const getAUser = async (req, res) => {
  try {
    const { email } = req.params || {};
    const result = await getAUserFromDB(email);
    if (!result) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: true,
        message: "User not found!!!",
      });
    }
    res.status(StatusCodes.OK).json({
      success: true,
      message: "User fetched successfully!!!",
      data: result,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Something went wrong while fetching user!!!",
      error: error.message,
    });
  }
};
const updateAnUser = async (req, res) => {
  try {
    const body = req.body;
    const { userId } = req.params || {};
    const userInfo = {
      name: body.name,
      division: body.division,
      district: body.district,
      upazila: body.upazila,
      phone: body.phone,
    };

    const result = updateAnUserFromDB(userId, userInfo);
    res.status(200).json({
      success: true,
      message: "User's Info updated successfully!!!",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while updating user's info!!!",
      error: error.message,
    });
  }
};

export default { createAUser, getAllUsers, getAUser, updateAnUser };
