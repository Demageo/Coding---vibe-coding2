const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    meals: [{
        dayOfWeek: { type: String, required: true }, // e.g., 'Monday'
        date: { type: Date },
        period: { type: String, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'], required: true },
        recipeName: { type: String, required: true },
        recipeId: { type: String }, // Ext API ID
        calories: { type: Number },
        consumed: { type: Boolean, default: false }
    }]
}, { timestamps: true });

module.exports = mongoose.model('MealPlan', mealPlanSchema);
