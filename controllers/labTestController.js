const LabTestPrescription = require('../models/LabTestPrescription');
const mongoose = require('mongoose');
const { validationResult } = require('express-validator');

// Create Lab Test Prescription
exports.createLabTestPrescription = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { consultation, appointmentId, patientId, labTestId, instructions } = req.body;

    const prescription = new LabTestPrescription({
      consultation,
      appointmentId,
      doctor: req.staff.id, // Set the doctor from the authenticated user
      patientId,
      labTestId,
      instructions
    });

    await prescription.save();
    
    const populatedPrescription = await LabTestPrescription.findById(prescription._id)
        .populate('doctor', 'name email')
        .populate('consultation');

    res.status(201).json({ message: 'Lab test prescription created successfully', prescription: populatedPrescription });
  } catch (err) {
    console.error("Error creating lab test prescription:", err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: err.message });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update Lab Test Prescription
exports.updateLabTestPrescription = async (req, res) => {
  try {
    const { prescriptionId } = req.params;
    const updateData = req.body;
    
    if (!mongoose.Types.ObjectId.isValid(prescriptionId)) {
        return res.status(400).json({ message: 'Invalid prescription ID format' });
    }
    
    const prescription = await LabTestPrescription.findByIdAndUpdate(
      prescriptionId, 
      updateData, 
      { new: true, runValidators: true }
    ).populate('doctor', 'name email').populate('consultation');
    
    if (!prescription) {
      return res.status(404).json({ message: 'Lab test prescription not found' });
    }
    
    res.json({ message: 'Lab test prescription updated successfully', prescription });
  } catch (err) {
    console.error("Error updating lab test prescription:", err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: err.message });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get Lab Test Prescriptions by Appointment ID
exports.getLabTestPrescriptionByAppointmentId = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    
    if (!appointmentId) {
      return res.status(400).json({ message: 'Appointment ID is required' });
    }
    
    const prescriptions = await LabTestPrescription.find({ appointmentId: appointmentId })
      .populate('doctor', 'name email')
      .populate('consultation')
      .sort({ createdAt: -1 });
    
    res.json(prescriptions);
  } catch (err) {
    console.error("Error getting lab test prescriptions by appointment ID:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// List Lab Test Prescriptions by Patient
exports.listLabTestPrescriptionsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;
    
    if (!patientId) {
      return res.status(400).json({ message: 'Patient ID is required' });
    }
    
    const prescriptions = await LabTestPrescription.find({ patientId: patientId, isActive: true })
      .populate('doctor', 'name email')
      .populate('consultation')
      .sort({ createdAt: -1 });
    
    res.json(prescriptions);
  } catch (err) {
    console.error("Error listing lab test prescriptions by patient:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// List Lab Test Prescriptions by Doctor
exports.listLabTestPrescriptionsByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
        return res.status(400).json({ message: 'Invalid doctor ID format' });
    }
    
    const prescriptions = await LabTestPrescription.find({ doctor: doctorId, isActive: true })
      .populate('doctor', 'name email')
      .populate('consultation')
      .sort({ createdAt: -1 });
    
    res.json(prescriptions);
  } catch (err) {
    console.error("Error listing lab test prescriptions by doctor:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get single lab test prescription by ID
exports.getLabTestPrescriptionById = async (req, res) => {
  try {
    const { prescriptionId } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(prescriptionId)) {
        return res.status(400).json({ message: 'Invalid prescription ID format' });
    }
    
    const prescription = await LabTestPrescription.findById(prescriptionId)
      .populate('doctor', 'name email')
      .populate('consultation');
    
    if (!prescription) {
      return res.status(404).json({ message: 'Lab test prescription not found' });
    }
    
    res.json(prescription);
  } catch (err) {
    console.error("Error getting lab test prescription by ID:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Deactivate Lab Test Prescription (Soft Delete)
exports.deactivateLabTestPrescription = async (req, res) => {
  try {
    const { prescriptionId } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(prescriptionId)) {
        return res.status(400).json({ message: 'Invalid prescription ID format' });
    }
    
    const prescription = await LabTestPrescription.findByIdAndUpdate(
      prescriptionId,
      { isActive: false },
      { new: true }
    ).populate('doctor', 'name email').populate('consultation');
    
    if (!prescription) {
      return res.status(404).json({ message: 'Lab test prescription not found' });
    }
    
    res.json({ message: 'Lab test prescription deactivated successfully', prescription });
  } catch (err) {
    console.error("Error deactivating lab test prescription:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};