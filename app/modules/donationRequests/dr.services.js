import DonationRequest from "./dr.model.js";

export const createADRToDB = async (drInfo) => {
  try {
    return await DonationRequest.create(drInfo);
  } catch (error) {
    throw new Error(error);
  }
};
export const getAllDRsFromDB = async (searchParams, sortBy) => {
  try {
    return DonationRequest.find(searchParams).sort(sortBy).lean();
  } catch (error) {
    throw new Error(error);
  }
};
export const getADRFromDB = async (requesterId) => {
  try {
    return DonationRequest.find({ requester: requesterId }).lean();
  } catch (error) {
    throw new Error(error);
  }
};
