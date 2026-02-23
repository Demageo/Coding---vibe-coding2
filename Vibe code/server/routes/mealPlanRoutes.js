const express = require('express');
const router = express.Router();
const { getMealPlan, createMealPlan } = require('../controllers/mealPlanController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getMealPlan)
    .post(protect, createMealPlan);

module.exports = router;
