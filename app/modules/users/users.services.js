// import User from "./users.model.js";

import User from "./users.model.js";

export const getAllUsersFromDB = async () => {
  try {
    return await User.find({}).lean();
  } catch (error) {
    throw new Error("User Service/" + error);
  }
};
