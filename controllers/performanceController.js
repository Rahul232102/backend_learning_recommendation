import Performance from '../models/Performance.js';

// ADD PERFORMANCE
export const addPerformance = async (req, res) => {
  try {
    const performance = await Performance.create(req.body);

    res.status(201).json({
      success: true,
      message: "Performance added successfully",
      data: performance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL PERFORMANCES
export const getPerformance = async (req, res) => {
  try {
    const performances = await Performance.find();

    res.status(200).json({
      success: true,
      count: performances.length,
      data: performances
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};