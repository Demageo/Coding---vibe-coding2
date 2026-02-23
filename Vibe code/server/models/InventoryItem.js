const mongoose = require('mongoose');

const inventoryItemSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        default: 1
    },
    unit: {
        type: String, // e.g., 'kg', 'liters', 'pieces'
        default: 'pieces'
    },
    category: {
        type: String,
        default: 'Pantry'
    },
    expirationDate: {
        type: Date
    },
    barcode: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('InventoryItem', inventoryItemSchema);
