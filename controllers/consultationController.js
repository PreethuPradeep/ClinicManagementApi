const Consultation = require('../models/Consultation');
const Appointment = require('../models/Appointment');
const { validationResult } = require('express-validator');

// Add Consultation Note
exports.addConsultationNote = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { appointmentId, symptoms, diagnosis, treatment, notes, followUpDate } = req.body;

    // Check if appointment exists
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
        return res.status(404).json({ message: 'Appointment not found' });
    }

    const consultation = new Consultation({
        appointmentId: appointmentId,
        doctor: req.staff.id, // Set the doctor from the authenticated user
        patientId: appointment.patient,
        symptoms,
        diagnosis,
        treatment,
        notes,
        followUpDate
    });

    await consultation.save();
    
    const populatedConsultation = await Consultation.findById(consultation._id)
        .populate('doctor', 'name email');

    res.status(201).json({ message: 'Consultation note added successfully', consultation: populatedConsultation });
  } catch (err) {
    console.error("Error adding consultation note:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update Consultation Note
exports.updateConsultationNote = async (req, res) => {
  try {
    const { consultationId } = req.params;
    const updateData = req.body;
    
    const consultation = await Consultation.findByIdAndUpdate(consultationId, updateData, { new: true })
        .populate('doctor', 'name email');

    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }
    
    res.json({ message: 'Consultation note updated successfully', consultation });
  } catch (err) {
    console.error("Error updating consultation note:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get Consultation Note by Appointment ID
exports.getConsultationByAppointmentId = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const consultation = await Consultation.findOne({ appointmentId: appointmentId })
      .populate('doctor', 'name email');
    
    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found for this appointment' });
    }
    
    res.json(consultation);
  } catch (err) {
    console.error("Error getting consultation by appointment ID:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// List Consultation Notes by Doctor
exports.listConsultationsByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const consultations = await Consultation.find({ 
      doctor: doctorId, 
      isActive: true 
    }).populate('doctor', 'name email');
    
    res.json(consultations);
  } catch (err) {
    console.error("Error listing consultations by doctor:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// List Consultation History by Patient
exports.listConsultationHistoryByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;
    const consultations = await Consultation.find({ 
      patientId: patientId, 
      isActive: true 
    }).populate('doctor', 'name email');
    
    res.json(consultations);
  } catch (err) {
    console.error("Error listing consultation history by patient:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// List Consultation History by Doctor
exports.listConsultationHistoryByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const consultations = await Consultation.find({ 
      doctor: doctorId, 
      isActive: true 
    }).populate('doctor', 'name email');
    
    res.json(consultations);
  } catch (err) {
    console.error("Error listing consultation history by doctor:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get Consultation History by Appointment ID
exports.getConsultationHistoryByAppointmentId = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const consultation = await Consultation.findOne({ appointmentId: appointmentId })
      .populate('doctor', 'name email');
    
    if (!consultation) {
      return res.status(404).json({ message: 'Consultation history not found' });
    }
    
    res.json(consultation);
  } catch (err) {
    console.error("Error getting consultation history by appointment ID:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};