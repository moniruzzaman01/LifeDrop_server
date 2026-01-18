import { StatusCodes } from "http-status-codes";
import { validateDonationRequest } from "./dr.validation.js";
import { createADRToDB, getADRFromDB, getAllDRsFromDB } from "./dr.services.js";

const createADR = async (req, res) => {
  try {
    const drInfo = req.body;
    const validation = validateDonationRequest.safeParse(drInfo);
    if (!validation.success) {
      return res.status(StatusCodes.UNPROCESSABLE_ENTITY).json({
        success: false,
        error: "Donation request validation failed!!!",
      });
    }

    const result = await createADRToDB(drInfo);
    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Donation request created successfully!!!",
      data: result,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Something went wrong while creating donation request!!!",
      error: error.message,
    });
  }
};
const getAllDRs = async (req, res) => {
  try {
    const { status, bloodGroup, sort } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (bloodGroup) filter.bloodGroup = bloodGroup;

    const sortBy = {};
    if (sort) sortBy[sort] = 1;

    const result = await getAllDRsFromDB(filter, sortBy);
    res.status(StatusCodes.OK).json({
      success: true,
      message: "All donation requests fetched successfully!!!",
      data: result,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Something went wrong while fetching donation request!!!",
      error: error.message,
    });
  }
};
const getADR = async (req, res) => {
  try {
    const { requesterId } = req.params || {};

    const result = await getADRFromDB(requesterId);
    res.status(StatusCodes.OK).json({
      success: true,
      message: "All donation requests fetched successfully!!!",
      data: result,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Something went wrong while fetching donation request!!!",
      error: error.message,
    });
  }
};

export default { createADR, getAllDRs, getADR };
