import Performance from "../models/Performance.js";

/* ---------- CREATE PERFORMANCE RECORD ---------- */

export const createPerformance = async (data) => {
  try {

    const performance = await Performance.create(data);

    return performance;

  } catch (error) {
    throw new Error(error.message);
  }
};


/* ---------- GET ALL PERFORMANCE RECORDS ---------- */

export const getAllPerformance = async () => {
  try {

    const performance = await Performance
      .find()
      .sort({ createdAt: -1 });

    return performance;

  } catch (error) {
    throw new Error(error.message);
  }
};