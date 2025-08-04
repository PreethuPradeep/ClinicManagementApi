const MedicinePrescription = require('../models/MedicinePrescription');
const { validationResult } = require('express-validator');
const mongoose = require('mongoose');

// Create Medicine Prescription
exports.createMedicinePrescription = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { consultation, appointmentId, patientId, medicineId, dosage, duration, instructions } = req.body;

    const prescription = new MedicinePrescription({
        consultation,
        appointmentId,
        doctor: req.staff.id, // Set the doctor from the authenticated user
        patientId,
        medicineId,
        dosage,
        duration,
        instructions
    });

    await prescription.save();
    
    const populatedPrescription = await MedicinePrescription.findById(prescription._id)
        .populate('doctor', 'name email')
        .populate('consultation');

    res.status(201).json({ message: 'Medicine prescription created successfully', prescription: populatedPrescription });
  } catch (err) {
    console.error("Error creating medicine prescription:", err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: err.message });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update Medicine Prescription
exports.updateMedicinePrescription = async (req, res) => {
  try {
    const { prescriptionId } = req.params;
    const updateData = req.body;
    
    if (!mongoose.Types.ObjectId.isValid(prescriptionId)) {
        return res.status(400).json({ message: 'Invalid prescription ID format' });
    }
    
    const prescription = await MedicinePrescription.findByIdAndUpdate(
      prescriptionId, 
      updateData, 
      { new: true, runValidators: true }
    ).populate('doctor', 'name email').populate('consultation');
    
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }
    
    res.json({ message: 'Medicine prescription updated successfully', prescription });
  } catch (err) {
    console.error("Error updating medicine prescription:", err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: err.message });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get Prescriptions by Appointment ID
exports.getPrescriptionsByAppointmentId = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    
    if (!appointmentId) {
      return res.status(400).json({ message: 'Appointment ID is required' });
    }
    
    const prescriptions = await MedicinePrescription.find({ appointmentId: appointmentId })
      .populate('doctor', 'name email')
      .populate('consultation')
      .sort({ createdAt: -1 });
    
    res.json(prescriptions);
  } catch (err) {
    console.error("Error getting prescriptions by appointment ID:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// List Prescriptions by Patient
exports.listPrescriptionsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;
    
    if (!patientId) {
      return res.status(400).json({ message: 'Patient ID is required' });
    }
    
    const prescriptions = await MedicinePrescription.find({ patientId: patientId, isActive: true })
      .populate('doctor', 'name email')
      .populate('consultation')
      .sort({ createdAt: -1 });
    
    res.json(prescriptions);
  } catch (err) {
    console.error("Error listing prescriptions by patient:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// List Prescriptions by Doctor
exports.listPrescriptionsByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
        return res.status(400).json({ message: 'Invalid doctor ID format' });
    }
    
    const prescriptions = await MedicinePrescription.find({ doctor: doctorId, isActive: true })
      .populate('doctor', 'name email')
      .populate('consultation')
      .sort({ createdAt: -1 });
    
    res.json(prescriptions);
  } catch (err) {
    console.error("Error listing prescriptions by doctor:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get single prescription by ID
exports.getPrescriptionById = async (req, res) => {
  try {
    const { prescriptionId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(prescriptionId)) {
        return res.status(400).json({ message: 'Invalid prescription ID format' });
    }
    
    const prescription = await MedicinePrescription.findById(prescriptionId)
      .populate('doctor', 'name email')
      .populate('consultation');
    
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }
    
    res.json(prescription);
  } catch (err) {
    console.error("Error getting prescription by ID:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Deactivate Prescription (Soft Delete)
exports.deactivatePrescription = async (req, res) => {
  try {
    const { prescriptionId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(prescriptionId)) {
        return res.status(400).json({ message: 'Invalid prescription ID format' });
    }
    
    const prescription = await MedicinePrescription.findByIdAndUpdate(
      prescriptionId,
      { isActive: false },
      { new: true }
    ).populate('doctor', 'name email').populate('consultation');
    
    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }
    
    res.json({ message: 'Prescription deactivated successfully', prescription });
  } catch (err) {
    console.error("Error deactivating prescription:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};