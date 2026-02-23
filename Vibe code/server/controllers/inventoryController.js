const InventoryItem = require('../models/InventoryItem');

// @desc    Get user inventory
// @route   GET /api/inventory
// @access  Private
const getInventory = async (req, res) => {
    try {
        const items = await InventoryItem.find({ user: req.user._id });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add inventory item
// @route   POST /api/inventory
// @access  Private
const addInventoryItem = async (req, res) => {
    try {
        const { name, quantity, unit, category, expirationDate, barcode } = req.body;

        // Check if ingredient already exists to sum quantity (simple approach)
        let item = await InventoryItem.findOne({ user: req.user._id, name: { $regex: new RegExp(`^${name}$`, 'i') } });

        if (item) {
            item.quantity += quantity || 1;
            if (expirationDate) item.expirationDate = expirationDate;
            await item.save();
        } else {
            item = await InventoryItem.create({
                user: req.user._id,
                name,
                quantity,
                unit,
                category,
                expirationDate,
                barcode
            });
        }

        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update/Delete inventory item handles low stock
// @route   PUT /api/inventory/:id
// @access  Private
const updateInventoryItem = async (req, res) => {
    try {
        const item = await InventoryItem.findById(req.params.id);

        if (!item) return res.status(404).json({ message: 'Item not found' });
        if (item.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const { action, quantity } = req.body; // action: 'consume' or 'edit'

        if (action === 'consume') {
            item.quantity -= quantity;
            if (item.quantity <= 0) {
                await item.deleteOne();
                return res.json({ message: 'Item removed', id: req.params.id });
            }
        } else {
            if (req.body.name) item.name = req.body.name;
            if (req.body.category) item.category = req.body.category;
            if (req.body.expirationDate) item.expirationDate = req.body.expirationDate;
            if (req.body.quantity) item.quantity = req.body.quantity;
            if (req.body.unit) item.unit = req.body.unit;
        }

        const updatedItem = await item.save();
        res.json(updatedItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getInventory, addInventoryItem, updateInventoryItem };
