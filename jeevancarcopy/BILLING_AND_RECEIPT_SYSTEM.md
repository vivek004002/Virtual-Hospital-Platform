# Billing and Receipt Generation System

## Overview

This implementation adds a comprehensive billing system with appointment charges for doctors, tax management for managers, and automated receipt generation with cash-only payment collection.

## Changes Made

### Backend Changes

#### 1. User Model (`Backend/models/userModel.js`)

Added new fields:

- `appointmentCharge` (Number): Consultation fee for doctors
- `taxRate` (Number): Tax percentage for managers

#### 2. Receipt Model (`Backend/models/receiptModel.js`) - NEW

Complete receipt tracking system with fields:

- `receiptNumber`: Unique auto-generated receipt number (format: RCP-XXXXXXXX-XXX)
- `appointmentId`: Reference to appointment
- `patientId`: Reference to patient
- `managerId`: Reference to manager who generated receipt
- `doctorId`: Reference to doctor (optional)
- `patientName` & `patientPhone`: Patient details
- `appointmentCharge`: Base consultation fee
- `taxRate` & `taxAmount`: Tax calculations
- `totalAmount`: Final amount to be paid
- `amountPaid`: Actual amount received
- `paymentMethod`: Fixed as "cash"
- `paymentStatus`: Payment status tracking
- `receiptDate`: Timestamp of receipt generation

#### 3. Appointment Model (`Backend/models/appointModel.js`)

Added:

- `receiptId`: Reference to generated receipt

#### 4. Receipt Controller (`Backend/controller/receiptController.js`) - NEW

Functions:

- `createReceipt`: Generate receipt with automatic calculations
- `getReceipt`: Fetch receipt by ID with authorization
- `getAllReceipts`: List all receipts (filtered by manager)
- `getReceiptByAppointment`: Get receipt for specific appointment

#### 5. User Controller (`Backend/controller/userController.js`)

Updated `registerUser` to handle:

- `appointmentCharge` for doctors
- `taxRate` for managers

#### 6. Receipt Routes (`Backend/routes/receiptRoute.js`) - NEW

- `POST /api/receipt/create` - Generate receipt (managers only)
- `GET /api/receipts` - List all receipts
- `GET /api/receipt/:id` - Get specific receipt
- `GET /api/receipt/appointment/:appointmentId` - Get receipt by appointment

#### 7. App Configuration (`Backend/app.js`)

Added receipt routes to the application

### Frontend Changes

#### 1. Register Doctor Form (`Frontend/src/pages/dash/operator/registerStaff.jsx`)

Added:

- Appointment Charge input field (₹)
- Required field validation
- Number input with minimum value 0

#### 2. Register Manager Form (`Frontend/src/pages/dash/operator/RegisterManager.jsx`)

Added:

- Tax Rate input field (%)
- Range validation (0-100)
- Decimal support for precise tax rates

#### 3. Generate Receipt Component (`Frontend/src/pages/dash/operator/GenerateReceipt.jsx`) - NEW

Features:

- Doctor selection dropdown with appointment charges
- Automatic bill calculation
- Tax calculation based on manager's tax rate
- Real-time total amount display
- Cash payment input with validation
- Minimum payment validation
- Receipt generation and navigation

#### 4. View Receipt Component (`Frontend/src/pages/dash/operator/ViewReceipt.jsx`) - NEW

Features:

- Professional receipt layout
- Complete patient and doctor details
- Itemized bill breakdown
- Tax calculation display
- Payment status indicator
- Manager details (issued by)
- Print functionality
- Change calculation if overpaid

#### 5. Routes (`Frontend/src/App.jsx` and `Frontend/src/pages/index.js`)

Added routes:

- `/dash/operator/receipt/generate/:appointmentId` - Generate receipt
- `/dash/operator/receipt/:id` - View receipt

## Features

### Doctor Registration

1. **Appointment Charges**
   - Each doctor has custom consultation fee
   - Stored during registration
   - Used in receipt calculation
   - Default: ₹200 if not specified

### Manager Registration

1. **Tax Rate Configuration**
   - Each manager sets their own tax rate
   - Percentage-based (0-100%)
   - Applied to all their appointments
   - Supports decimal values (e.g., 18.5%)

### Receipt Generation

1. **Automatic Calculations**

   - Base charge from doctor's appointment fee
   - Tax calculated using manager's tax rate
   - Total amount = Appointment Charge + Tax Amount
   - Change calculation if overpaid

2. **Payment Collection**

   - Cash only payment method
   - Minimum payment validation
   - Exact or overpayment accepted
   - Change amount displayed

3. **Receipt Number**

   - Auto-generated unique number
   - Format: RCP-XXXXXXXX-XXX
   - Timestamp-based for uniqueness

4. **Authorization**
   - Only managers can generate receipts
   - Managers can only view their own receipts
   - Prevents unauthorized access

### Receipt Display

1. **Professional Layout**

   - Hospital header
   - Receipt number and date
   - Patient details
   - Doctor details (if applicable)
   - Itemized bill breakdown
   - Payment status
   - Manager details (issued by)

2. **Print Functionality**
   - Print-optimized layout
   - Clean formatting for physical receipts
   - Hides UI elements when printing

## API Endpoints

### Create Receipt

```
POST /api/receipt/create
Authorization: Required (Manager only)
Body: {
  appointmentId: "appointment_id",
  doctorId: "doctor_id" (optional),
  amountPaid: 600
}
Response: {
  success: true,
  receipt: { ... },
  message: "Receipt generated successfully"
}
```

### Get Receipt

```
GET /api/receipt/:id
Authorization: Required
Response: {
  success: true,
  receipt: { ... }
}
```

### Get All Receipts

```
GET /api/receipts
Authorization: Required
Response: {
  success: true,
  count: 10,
  receipts: [ ... ]
}
```

### Get Receipt by Appointment

```
GET /api/receipt/appointment/:appointmentId
Authorization: Required
Response: {
  success: true,
  receipt: { ... }
}
```

## Calculation Examples

### Example 1: General Consultation

- Appointment Charge: ₹200 (default)
- Tax Rate: 18%
- Tax Amount: ₹36
- **Total Amount: ₹236**

### Example 2: Specialist Consultation

- Appointment Charge: ₹500 (doctor's fee)
- Tax Rate: 18%
- Tax Amount: ₹90
- **Total Amount: ₹590**

### Example 3: With Overpayment

- Total Amount: ₹590
- Amount Paid: ₹600
- **Change: ₹10**

## Workflow

### 1. Doctor Registration

```
Manager → Register Doctor → Enter Details + Appointment Charge → Submit
```

### 2. Manager Registration

```
Admin → Register Manager → Enter Details + Tax Rate + OPD Timings → Submit
```

### 3. Appointment Creation

```
Manager → Create Appointment → Patient Details → Submit
(Appointment automatically assigned to manager)
```

### 4. Receipt Generation

```
Manager → Select Appointment → Generate Receipt →
Select Doctor (optional) → View Bill Summary →
Enter Cash Amount → Generate Receipt → View/Print Receipt
```

## Security Features

1. **Authorization**

   - Only authenticated users can access receipt endpoints
   - Only managers can generate receipts
   - Managers can only view their own receipts

2. **Data Validation**

   - Payment amount must meet minimum requirement
   - Tax rate limited to 0-100%
   - Appointment charge must be positive

3. **Audit Trail**
   - Receipt number for tracking
   - Manager ID stored with receipt
   - Timestamp of generation
   - Cannot modify after generation

## Database Schema

### User Model Additions

```javascript
appointmentCharge: {
  type: Number,
  default: 0,
},
taxRate: {
  type: Number,
  default: 0,
}
```

### Receipt Model

```javascript
{
  receiptNumber: String (unique),
  appointmentId: ObjectId,
  patientId: ObjectId,
  managerId: ObjectId,
  doctorId: ObjectId (optional),
  patientName: String,
  patientPhone: String,
  appointmentCharge: Number,
  taxRate: Number,
  taxAmount: Number,
  totalAmount: Number,
  amountPaid: Number,
  paymentMethod: "cash",
  paymentStatus: "paid" | "pending",
  receiptDate: Date
}
```

## Benefits

1. **Financial Tracking**: Complete record of all transactions
2. **Tax Compliance**: Automatic tax calculation and documentation
3. **Accountability**: Each receipt linked to manager who generated it
4. **Professional**: Print-ready receipts for patients
5. **Flexibility**: Different charges for different doctors
6. **Transparency**: Clear breakdown of charges and taxes
7. **Cash Management**: Tracks cash collections per manager

## Notes

- Payment method is restricted to cash only
- Receipts cannot be modified after generation
- Each appointment can have only one receipt
- Receipt numbers are unique and auto-generated
- Tax rate is set per manager, not per appointment
- Appointment charges are set per doctor
- Change is calculated automatically for overpayments
- Print functionality uses browser's print dialog
