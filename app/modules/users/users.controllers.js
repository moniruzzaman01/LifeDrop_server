import { getAllUsersFromDB } from "./users.services.js";

const getAllUsers = async (_req, res) => {
  try {
    const result = await getAllUsersFromDB();
    res.status(200).json({
      success: true,
      message: "All users fetched successfully!!!",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching all users!!!",
      error: error.message,
    });
  }
};

export default { getAllUsers };
