const MealPlan = require('../models/MealPlan');

// @desc    Get user's meal plan for specific date range
// @route   GET /api/mealplan
// @access  Private
const getMealPlan = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;

        let query = { user: req.user._id };

        if (startDate && endDate) {
            query.startDate = { $gte: new Date(startDate) };
            query.endDate = { $lte: new Date(endDate) };
        }

        const plans = await MealPlan.find(query).sort({ startDate: -1 });
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create weekly meal plan
// @route   POST /api/mealplan
// @access  Private
const createMealPlan = async (req, res) => {
    try {
        const { startDate, endDate, meals } = req.body;

        // Simple validation
        if (!startDate || !endDate || !meals) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const plan = await MealPlan.create({
            user: req.user._id,
            startDate,
            endDate,
            meals
        });

        res.status(201).json(plan);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getMealPlan, createMealPlan };
