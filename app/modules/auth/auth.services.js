import { signToken } from "../../utils/jwt.js";
import User from "../users/users.model.js";

export const loginUser = async (email) => {
  const user = await User.findOne(email).lean();
  if (!user) return null;

  const token = signToken(email);

  return { user, token };
};
