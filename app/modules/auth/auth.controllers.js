import { StatusCodes } from "http-status-codes";
import { loginUser } from "./auth.services.js";

const login = async (req, res) => {
  try {
    const result = await loginUser(req.body);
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

export default {
  login,
};
