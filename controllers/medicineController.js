const Medicine = require('../models/Medicine');
const { validationResult } = require('express-validator');
const mongoose = require('mongoose');

// Add New Medicine
exports.addMedicine = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const medicineData = req.body;
    const medicine = new Medicine(medicineData);
    await medicine.save();
    res.status(201).json({ message: 'Medicine added successfully', medicine });
  } catch (err) {
    console.error("Error adding medicine:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update Medicine Details
exports.updateMedicine = async (req, res) => {
  try {
    const { medicineId } = req.params;
    const updateData = req.body;
    
    if (!mongoose.Types.ObjectId.isValid(medicineId)) {
        return res.status(400).json({ message: 'Invalid medicine ID format' });
    }
    
    const medicine = await Medicine.findByIdAndUpdate(medicineId, updateData, { new: true, runValidators: true });
    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }
    
    res.json({ message: 'Medicine updated successfully', medicine });
  } catch (err) {
    console.error("Error updating medicine:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get Medicine by ID
exports.getMedicineById = async (req, res) => {
  try {
    const { medicineId } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(medicineId)) {
        return res.status(400).json({ message: 'Invalid medicine ID format' });
    }

    const medicine = await Medicine.findById(medicineId);
    
    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }
    
    res.json(medicine);
  } catch (err) {
    console.error("Error getting medicine by ID:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// List All Medicines
exports.listAllMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({ isActive: true });
    res.json(medicines);
  } catch (err) {
    console.error("Error listing all medicines:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Deactivate Medicine
exports.deactivateMedicine = async (req, res) => {
  try {
    const { medicineId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(medicineId)) {
        return res.status(400).json({ message: 'Invalid medicine ID format' });
    }

    const medicine = await Medicine.findById(medicineId);
    
    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }
    
    medicine.isActive = false;
    await medicine.save();
    
    res.json({ message: 'Medicine deactivated successfully' });
  } catch (err) {
    console.error("Error deactivating medicine:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};