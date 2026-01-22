import { StatusCodes } from "http-status-codes";
import { generateToken, getUserRoleFromDB } from "./auth.services.js";

const getToken = async (req, res) => {
  try {
    const result = await generateToken(req.body);
    if (result) {
      res.status(StatusCodes.OK).json({
        success: true,
        message: "Token generated successfully!!!",
        data: result,
      });
    } else {
      res.status(StatusCodes.NOT_FOUND).json({
        success: true,
        message: "User not found!!!",
        data: null,
      });
    }
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      error: error.message,
    });
  }
};
const getUserRole = async (req, res) => {
  try {
    const { email } = req.body;
    const result = await getUserRoleFromDB(email);
    res.status(200).json({
      success: true,
      message: "Roles fetched successfully",
      data: result ? { role: result.role } : {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong!!!",
      error: error.message,
    });
  }
};

export default {
  getToken,
  getUserRole,
};
