# Clinic Management System - Backend API

A comprehensive REST API for managing a clinic's operations including staff, patients, appointments, consultations, prescriptions, lab tests, inventory, and billing.

## Features

-   **Authentication & Authorization**: JWT-based authentication with role-based access control for security.
-   **User Management**: Profiles for all staff, including doctors, receptionists, lab technicians, and pharmacists.
-   **Patient Management**: Complete patient registration, medical history, and information management.
-   **Appointment System**: Schedule, manage, and track patient appointments with conflict detection.
-   **Consultation Management**: Enables doctors to create and manage consultation notes and medical records.
-   **Prescription System**: Doctors can issue prescriptions for medicine and lab tests.
-   **Inventory Management**: Track medicine stock levels and receive low stock alerts.
-   **Billing System**: Generate and manage bills for appointments and process payments.
-   **Lab Test Management**: Manage lab test prescriptions and record results.

---

## Tech Stack

-   **Node.js**: JavaScript runtime environment
-   **Express.js**: Web framework for building the API
-   **MongoDB**: NoSQL database for data storage
-   **Mongoose**: ODM for MongoDB to model application data
-   **JSON Web Tokens (JWT)**: For secure authentication
-   **bcryptjs**: For password hashing and security
-   **CORS**: Enables cross-origin resource sharing
-   **dotenv**: For managing environment variables
-   **express-validator**: For request data validation

---

## Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd clinicmanagementapi
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory and add the following variables:
    ```env
    MONGO_URI=mongodb://localhost:27017/clinic_management
    JWT_SECRET=your_jwt_secret_here
    PORT=5000
    ADMIN_EMAIL=admin@clinic.com
    ADMIN_PASSWORD=your_admin_password
    ADMIN_ROLE_ID=1
    ```

4.  **Start the server**
    -   For development with auto-reloading:
        ```bash
        npm run dev
        ```
    -   For production:
        ```bash
        npm start
        ```

---

## API Endpoints

All protected endpoints require a JWT token in the `Authorization` header: `Authorization: Bearer <your-jwt-token>`.

### **Authentication**

-   `POST /api/auth/login`: User and admin login.

### **Administrator Endpoints (`/api/admin`)**
*(Requires Admin Role)*

-   `POST /addStaff`: Create a new staff member (doctor, receptionist, etc.).
-   `GET /getAllStaff`: Get a list of all staff members.
-   `GET /getStaffById/{id}`: Get a specific staff member by their ID.
-   `PATCH /updateStaff/{id}`: Update a staff member's details.
-   `PUT /deactivateStaff/{id}`: Deactivate a staff member's account.
-   `PUT /resetPassword/{staffId}`: Reset a staff member's password.

### **Receptionist Endpoints**
*(Requires Receptionist Role)*

#### Patient Management (`/api/patients`)
-   `POST /register`: Register a new patient.
-   `PUT /update/:patientId`: Update a patient's information.
-   `GET /getPatientsById/:patientId`: Get details for a specific patient (also accessible to Doctors).
-   `GET /getAllPatients`: Get a list of all patients (also accessible to Doctors).
-   `PATCH /deactivate/:patientId`: Deactivate a patient's record.

#### Appointment Management (`/api/appointments`)
-   `POST /`: Schedule a new appointment.
-   `PUT /:appointmentId`: Update an existing appointment.
-   `GET /:appointmentId`: Get details for a specific appointment.
-   `GET /`: Get a list of appointments, can be filtered by date.
-   `GET /patient/:patientId`: Get all appointments for a specific patient.
-   `GET /doctor/:doctorId`: Get all appointments for a specific doctor.
-   `PATCH /:appointmentId/cancel`: Cancel an appointment.

#### Billing (`/api/billing`)
-   `POST /`: Generate a new bill for an appointment.
-   `PUT /:appointmentId`: Update an existing bill.
-   `GET /:appointmentId`: Get the bill for a specific appointment.
-   `GET /`: Get a list of all bills, can be filtered by date range.
-   `GET /id/:billingId`: Get a bill by its own ID.
-   `POST /:billingId/payment`: Process a payment for a bill.

### **Doctor Endpoints**
*(Requires Doctor Role)*

#### Consultation Management (`/api/consultations`)
-   `POST /`: Add a new consultation note.
-   `PUT /:consultationId`: Update a consultation note.
-   `GET /appointment/:appointmentId`: Get consultation notes for an appointment.
-   `GET /doctor/:doctorId`: List all consultations by a specific doctor.
-   `GET /patient/:patientId`: Get the consultation history for a patient.
-   `GET /doctor/:doctorId/history`: Get the consultation history for a doctor.

#### Prescription Management (`/api/prescriptions`)
-   `POST /medicine`: Create a new medicine prescription.
-   `PUT /medicine/:prescriptionId`: Update a medicine prescription.
-   `PATCH /medicine/:prescriptionId/deactivate`: Deactivate a medicine prescription.
-   `GET /medicine/appointment/:appointmentId`: Get medicine prescriptions for an appointment.
-   `GET /medicine/patient/:patientId`: Get medicine prescriptions for a patient.
-   `POST /labtest`: Create a new lab test prescription.
-   `PUT /labtest/:prescriptionId`: Update a lab test prescription.
-   `PATCH /labtest/:prescriptionId/deactivate`: Deactivate a lab test prescription.
-   `GET /labtest/appointment/:appointmentId`: Get lab test prescriptions for an appointment.
-   `GET /labtest/patient/:patientId`: Get lab test prescriptions for a patient.

### **Pharmacist Endpoints**
*(Requires Pharmacist Role)*

#### Medicine Management (`/api/medicines`)
-   `POST /`: Add a new medicine to the catalog.
-   `PUT /:medicineId`: Update medicine details.
-   `GET /:medicineId`: Get details for a specific medicine.
-   `GET /`: List all available medicines.
-   `PATCH /:medicineId/deactivate`: Deactivate a medicine.

#### Inventory Management (`/api/inventory`)
-   `POST /medicine`: Add a new medicine item to the inventory.
-   `PUT /medicine/:medicineStockId`: Update the quantity of a medicine in stock.
-   `GET /medicine/:medicineId`: Get inventory details for a specific medicine.
-   `GET /medicine`: List all inventory items.
-   `PATCH /medicine/:medicineStockId/flag-low`: Flag an inventory item as low stock.

### **Lab Technician Endpoints**
*(Requires Lab Technician Role)*

#### Lab Test Management (`/api/labtests`)
-   `POST /`: Create a new lab test prescription.
-   `PUT /:prescriptionId`: Update a lab test prescription.
-   `GET /:prescriptionId`: Get a lab test prescription by its ID.
-   `PATCH /:prescriptionId/deactivate`: Deactivate a lab test prescription.
-   `GET /appointment/:appointmentId`: Get lab test prescriptions for an appointment.
-   `GET /patient/:patientId`: Get lab test prescriptions for a patient.

#### Lab Result Management (`/api/labresult`)
-   `POST /`: Create a new lab result record.
-   `PUT /record/:labResultId`: Record the results for a specific lab test.
-   `GET /:labResultId`: Get a specific lab result by its ID.
--   `GET /date-range`: Get lab results within a specific date range.


---

## User Roles

The API uses a role-based access control system to manage permissions:

-   **Admin (roleId: 1)**: Full system access, including staff management.
-   **Doctor (roleId: 2)**: Manages consultations, prescriptions, and can view patient records.
-   **Receptionist (roleId: 3)**: Manages patient registration, appointments, and billing.
-   **Pharmacist (roleId: 4)**: Manages the medicine inventory and can view prescriptions.
-   **Lab Technician (roleId: 5)**: Manages lab tests and records results.

---

## Contributing

Contributions are welcome! Please follow these steps:

1.  Fork the repository.
2.  Create a new feature branch (`git checkout -b feature/your-feature-name`).
3.  Make your changes.
4.  Commit your changes (`git commit -m 'Add some feature'`).
5.  Push to the branch (`git push origin feature/your-feature-name`).
6.  Open a pull request.

## License

This project is licensed under the MIT License.