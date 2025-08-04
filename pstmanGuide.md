
### **Corrected & Completed Postman Guide**

-----

### **ADMIN (`roleId: 1`)**

  * **Authorization**: All endpoints below require a Bearer Token obtained by logging in as an Admin.

**1. Login as Admin**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/auth/login`
  * **Body**:
    ```json
    {
        "email": "admin@clinic.com",
        "password": "1234",
        "roleId": 1
    }
    ```

**2. Add New Staff**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/admin/addStaff`
  * **Body (Example for a Receptionist)**:
    ```json
    {
        "name": "Jaquiline Fernandes",
        "age": 30,
        "email": "jacquiline.fernandes@clinic.com",
        "password": "receptionistpass",
        "address": "New York",
        "contactNo": "1234567890",
        "roleId": 3
    }
    ```

**3. Get All Staff**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/admin/getAllStaff`

**4. Get Staff by ID**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/admin/getStaffById/{staff_db_id}`

**5. Update Staff**

  * **Method**: `PATCH`
  * **Endpoint**: `http://localhost:5000/api/admin/updateStaff/{staff_db_id}`
  * **Body**:
    ```json
    {
        "name": "Albin Joe",
        "email": "albin.joe@clinic.com"
    }
    ```

**6. Reset Staff Password**

  * **Method**: `PUT`
  * **Endpoint**: `http://localhost:5000/api/admin/resetPassword/{staff_custom_id}` (e.g., `DOC001`)

**7. Deactivate Staff**

  * **Method**: `PUT`
  * **Endpoint**: `http://localhost:5000/api/admin/deactivateStaff/{staff_db_id}`

-----

### **RECEPTIONIST (`roleId: 3`)**

  * **Authorization**: All endpoints below require a Bearer Token obtained by logging in as a Receptionist.

**1. Login as Receptionist**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/auth/login`
  * **Body**:
    ```json
    {
        "email": "albin.joe@clinic.com",
        "password": "1234",
        "roleId": 3
    }
    ```

**2. Add Patient**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/patients/register` (Corrected: removed extra `/api`)
  * **Body**:
    ```json
    {
        "name": "Alfred",
        "email": "alfred.solomon@gmail.com",
        "phone": "555-123-4567",
        "dateOfBirth": "1990-01-01",
        "gender": "male",
        "address": { "street": "123 New Street" },
        "emergencyContact": { "name": "Maria Alfred", "relationship": "Spouse", "phone": "0987654321" },
        "allergies": ["Peanuts"],
        "bloodGroup": "O+"
    }
    ```

**3. Update Patient**

  * **Method**: `PUT`
  * **Endpoint**: `http://localhost:5000/api/patients/update/{patient_db_id}`

**4. Get Patient by ID**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/patients/getPatientsById/{patient_db_id}` (Corrected: endpoint name)

**5. List All Patients**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/patients/getAllPatients`

**6. Deactivate Patient**

  * **Method**: `PATCH`
  * **Endpoint**: `http://localhost:5000/api/patients/deactivate/{patient_db_id}`

**7. Schedule Appointment**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/appointments` (Corrected: endpoint name)
  * **Body**:
    ```json
    {
        "patientId": "{patient_db_id}",
        "doctorId": "{doctor_db_id}",
        "appointmentDate": "2025-08-05",
        "appointmentTime": "10:30",
        "reason": "Annual Checkup"
    }
    ```

**8. Update Appointment**

  * **Method**: `PUT`
  * **Endpoint**: `http://localhost:5000/api/appointments/{appointment_db_id}` (Corrected: endpoint name)

**9. Get Appointment by ID**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/appointments/{appointment_db_id}` (Corrected: endpoint name)

**10. List All Appointments**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/appointments` (Corrected: endpoint name)

**11. Cancel Appointment**

  * **Method**: `PATCH`
  * **Endpoint**: `http://localhost:5000/api/appointments/{appointment_db_id}/cancel`
  * **Body**:
    ```json
    {
        "cancellationReason": "Patient rescheduled"
    }
    ```

**12. Generate Bill**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/billing`
  * **Body**:
    ```json
    {
      "appointmentId": "{appointment_db_id}",
      "consultationFee": 500,
      "dueDate": "2025-09-30"
    }
    ```

**13. Process Payment**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/billing/{billing_db_id}/payment`
  * **Body**:
    ```json
    {
        "amount": 500,
        "paymentMethod": "card"
    }

-----

### **DOCTOR (`roleId: 2`)**

  * **Authorization**: All endpoints below require a Bearer Token from a Doctor.
  * **Doctor ID (`_id`)**: `688b1c557dbc2480ce9ad257`
  * **Patient ID (`_id`)**: `68911113ad401c1ef5f061b3`
  * **Appointment ID (`_id`)**: `689114804c1e251d698c95d9`

**1. Login as Doctor**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/auth/login`
  * **Body**:
    ```json
    {
        "email": "mohammed.rishin@clinic.com",
        "password": "1234",
        "roleId": 2
    }
    ```

**2. Add Consultation Note**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/consultations`
  * **Body**:
    ```json
    {
      "appointmentId": "689114804c1e251d698c95d9",
      "symptoms": "Sore throat and mild fever",
      "diagnosis": "Common cold",
      "treatment": "Rest, fluids, and paracetamol",
      "notes": "Advised to monitor temperature."
    }
    ```

**3. Create Medicine Prescription**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/prescriptions/medicine`
  * **Body** (Assuming a consultation was just created):
    ```json
    {
      "consultation": "{consultation_db_id_from_previous_step}",
      "appointmentId": "APT0003",
      "patientId": "PAT0002",
      "medicineId": "MED001",
      "dosage": "1 tablet, every 6 hours",
      "duration": "3 days",
      "instructions": "Take with food"
    }
    ```

**4. Create Lab Test Prescription**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/prescriptions/labtest`
  * **Body**:
    ```json
    {
        "consultation": "{consultation_db_id}",
        "appointmentId": "APT0003",
        "patientId": "PAT0002",
        "labTestId": "LAB001",
        "instructions": "Complete Blood Count (CBC)"
    }
    ```

**5. View Their Appointments**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/appointments/doctor/688b1c557dbc2480ce9ad257`

-----

### **PHARMACIST (`roleId: 4`)**

  * **Authorization**: All endpoints below require a Bearer Token from a Pharmacist.
  * **Pharmacist ID (`_id`)**: `68909a1e2698e3c6ae5d4e7c`

**1. Login as Pharmacist**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/auth/login`
  * **Body**:
    ```json
    {
        "email": "libiya.jl@clinic.com",
        "password": "1234",
        "roleId": 4
    }
    ```

**2. Add a New Medicine to the Catalog**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/medicines`
  * **Body**:
    ```json
    {
      "name": "Amoxicillin 250mg",
      "manufacturer": "Global Pharma",
      "price": 120,
      "quantity": 500,
      "expiryDate": "2026-10-31"
    }
    ```

**3. Add Medicine to Inventory**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/inventory/medicine`
  * **Body** (Use the `_id` of the medicine created above):
    ```json
    {
      "medicine": "{new_medicine_db_id}",
      "quantity": 500,
      "reorderLevel": 100
    }
    ```

**4. Update Inventory Quantity**

  * **Method**: `PUT`
  * **Endpoint**: `http://localhost:5000/api/inventory/medicine/{inventory_item_db_id}`
  * **Body**:
    ```json
    {
      "quantity": 450
    }
    ```

**5. List All Medicines in Catalog**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/medicines`

**6. List All Inventory Items**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/inventory/medicine`

-----

### **LAB TECHNICIAN (`roleId: 5`)**

  * **Authorization**: All endpoints below require a Bearer Token from a Lab Technician.
  * **Lab Technician ID (`_id`)**: `68909a412698e3c6ae5d4e80`

**1. Login as Lab Technician**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/auth/login`
  * **Body**:
    ```json
    {
        "email": "preethu.pradeep@clinic.com",
        "password": "1234",
        "roleId": 5
    }
    ```

**2. Create a Lab Result Record**

  * **Method**: `POST`
  * **Endpoint**: `http://localhost:5000/api/labresult`
  * **Body** (Link the patient, doctor, and test prescription):
    ```json
    {
        "patient": "68911113ad401c1ef5f061b3",
        "doctor": "688b1c557dbc2480ce9ad257",
        "labTest": "{lab_test_prescription_db_id}",
        "appointment": "689114804c1e251d698c95d9",
        "results": "Pending"
    }
    ```

**3. Record the Test Results**

  * **Method**: `PUT`
  * **Endpoint**: `http://localhost:5000/api/labresult/record/{lab_result_db_id}`
  * **Body**:
    ```json
    {
      "results": "WBC Count: 8,500 cells/mcL. RBC Count: 4.9 million cells/mcL.",
      "notes": "Patient's blood counts appear normal."
    }
    ```

**4. View Lab Prescriptions for a Patient**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/labtests/patient/PAT0002`

**5. View Lab Results for an Appointment**

  * **Method**: `GET`
  * **Endpoint**: `http://localhost:5000/api/labresult/appointment/689114804c1e251d698c95d9`