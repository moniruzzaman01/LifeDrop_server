// import User from "./users.model.js";

import User from "./users.model.js";

export const createAUserToDB = async (userInfo) => {
  try {
    return await User.create(userInfo);
  } catch (error) {
    throw new Error(error);
  }
};
export const getAllUsersFromDB = async (searchParams) => {
  try {
    return await User.find(searchParams).lean();
  } catch (error) {
    throw new Error(error);
  }
};
export const getAUserFromDB = async (email) => {
  try {
    return await User.findOne({ email });
  } catch (error) {
    throw new Error(error);
  }
};
export const updateAnUserFromDB = async (userId, userInfo) => {
  try {
    return await User.findByIdAndUpdate(userId, userInfo);
  } catch (error) {
    throw new Error(error);
  }
};
