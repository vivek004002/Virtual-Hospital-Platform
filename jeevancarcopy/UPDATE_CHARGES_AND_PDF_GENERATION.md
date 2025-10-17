# Update Charges/Tax and PDF Generation Implementation

## Overview

This implementation adds the ability to update doctor appointment charges and manager tax rates, plus automatic PDF generation after appointment creation.

## Changes Made

### Backend Changes

#### 1. User Controller (`Backend/controller/userController.js`)

**Updated `updateDoctor`:**

- Added validation for `appointmentCharge` updates
- Ensures charge cannot be negative
- Allows updating appointment fees anytime

**Updated `updateManager`:**

- Added validation for `taxRate` updates
- Ensures tax rate is between 0-100%
- Allows updating tax rate anytime

### Frontend Changes

#### 1. Edit Doctor Component (`Frontend/src/pages/dash/operator/EditDoctor.jsx`)

Added:

- Appointment Charge field in edit form
- Pre-populated with current charge
- Number input with validation
- Updates doctor's consultation fee

#### 2. Edit Manager Component (`Frontend/src/pages/dash/operator/EditManager.jsx`) - NEW

Complete profile editing for managers:

- Personal information (name, email, phone, etc.)
- OPD timings (start and end time)
- Tax rate configuration
- Form validation
- Success/error handling
- Auto-refresh after update

#### 3. Create Appointment Component (`Frontend/src/pages/dash/operator/CreateAppointment.jsx`)

Updated:

- Added automatic prompt after appointment creation
- Asks user if they want to generate receipt
- Redirects to receipt generation page if confirmed
- Maintains existing flow if declined

#### 4. View Receipt Component (`Frontend/src/pages/dash/operator/ViewReceipt.jsx`)

Added:

- "Download PDF" button
- Uses browser's print-to-PDF functionality
- Print-optimized CSS for clean PDFs
- Professional receipt layout

#### 5. Sidebar Navigation (`Frontend/src/components/elements/Sidebar.jsx`)

Updated Manager menu:

- "Register Manager" option
- "Edit My Profile" option (for logged-in manager)

#### 6. Routes (`Frontend/src/App.jsx` and `Frontend/src/pages/index.js`)

Added:

- `/dash/operator/manager/edit` - Edit manager profile

## Features

### 1. Update Doctor Charges

**Access:** Manager → Doctors → View All Doctors → Edit Doctor

**Fields Editable:**

- Name, Email, Phone
- Gender, DOB, Address
- Qualification
- **Appointment Charge** (₹)
- Medical Specialties

**Validation:**

- Charge must be ≥ 0
- All required fields must be filled
- Specialty selection required

### 2. Update Manager Profile

**Access:** Manager → Manager → Edit My Profile

**Fields Editable:**

- Name, Email, Phone
- Gender, DOB, Address
- Qualification
- OPD Start Time
- OPD End Time
- **Tax Rate** (%)

**Validation:**

- Tax rate must be 0-100%
- OPD timings required
- All required fields must be filled

### 3. Automatic Receipt Generation Prompt

**Flow:**

1. Manager creates appointment
2. System shows success message
3. Popup asks: "Would you like to generate a receipt now?"
4. If YES → Redirects to receipt generation page
5. If NO → Stays on appointment page

### 4. PDF Generation

**Methods:**

1. **Download PDF Button:**

   - Click "Download PDF" on receipt page
   - Opens browser print dialog
   - Select "Save as PDF" as printer
   - Choose location and save

2. **Print Button:**
   - Click "Print Receipt"
   - Opens browser print dialog
   - Can print or save as PDF

**PDF Features:**

- Professional layout
- Hospital header
- Complete patient details
- Doctor information
- Itemized bill breakdown
- Tax calculations
- Payment status
- Manager details
- Clean formatting (no UI elements)

## Workflows

### Update Doctor Appointment Charge

```
Manager Login → Doctors → View All Doctors →
Select Doctor → Edit → Update Appointment Charge → Save
```

### Update Manager Tax Rate

```
Manager Login → Manager → Edit My Profile →
Update Tax Rate → Save → Profile Refreshed
```

### Create Appointment with Receipt

```
Manager Login → Patient → Create Appointment →
Fill Details → Submit → Popup Appears →
Click "OK" → Receipt Generation Page →
Select Doctor → Enter Payment → Generate Receipt →
View/Download PDF
```

### Generate PDF Receipt

```
View Receipt → Click "Download PDF" →
Browser Print Dialog → Select "Save as PDF" →
Choose Location → Save
```

## API Endpoints

### Update Doctor

```
PUT /api/user/doctor/:id
Authorization: Required (Manager)
Body: {
  name: "Dr. John Doe",
  appointmentCharge: 600,
  specialty: ["Cardiologist"],
  ...other fields
}
Response: {
  success: true,
  doctor: { ... },
  message: "Doctor information updated successfully"
}
```

### Update Manager

```
PUT /api/user/manager/:id
Authorization: Required (Manager)
Body: {
  name: "Manager Name",
  taxRate: 18,
  opdTimings: {
    startTime: "09:00",
    endTime: "17:00"
  },
  ...other fields
}
Response: {
  success: true,
  manager: { ... },
  message: "Manager information updated successfully"
}
```

## Validation Rules

### Doctor Update

- `appointmentCharge`: Must be ≥ 0
- Cannot update password through this endpoint
- All other fields follow registration validation

### Manager Update

- `taxRate`: Must be 0-100%
- `opdTimings`: Both start and end time required
- Cannot update password through this endpoint
- All other fields follow registration validation

## Use Cases

### Use Case 1: Doctor Increases Consultation Fee

```
Scenario: Dr. Smith wants to increase fee from ₹500 to ₹600
Steps:
1. Manager edits Dr. Smith's profile
2. Updates appointment charge to 600
3. Saves changes
4. New appointments use ₹600 fee
5. Receipts automatically calculate with new fee
```

### Use Case 2: Manager Updates Tax Rate

```
Scenario: Tax rate changes from 18% to 20%
Steps:
1. Manager edits their profile
2. Updates tax rate to 20
3. Saves changes
4. All new receipts use 20% tax rate
5. Old receipts remain unchanged
```

### Use Case 3: Quick Receipt After Appointment

```
Scenario: Manager creates appointment and needs immediate receipt
Steps:
1. Create appointment
2. Click "OK" on popup
3. Select doctor (if applicable)
4. Enter cash payment
5. Generate receipt
6. Download PDF immediately
7. Give to patient
```

### Use Case 4: Generate PDF for Records

```
Scenario: Manager needs PDF copy for accounting
Steps:
1. View receipt
2. Click "Download PDF"
3. In print dialog, select "Save as PDF"
4. Choose "Receipts" folder
5. Save with receipt number as filename
6. File ready for accounting records
```

## Benefits

1. **Flexibility**: Update charges and tax rates anytime
2. **Accuracy**: Always use current rates for new receipts
3. **Efficiency**: Quick receipt generation after appointment
4. **Professional**: Clean PDF receipts for patients
5. **Record Keeping**: Easy PDF download for accounting
6. **User-Friendly**: Simple popup prompt for receipt generation
7. **Validation**: Prevents invalid charge/tax values

## Technical Details

### PDF Generation

- Uses browser's native print functionality
- CSS media query `@media print` for print-specific styling
- Hides UI elements (buttons, navigation) in print view
- Maintains professional layout in PDF
- Works across all modern browsers
- No external PDF library required

### Print CSS

```css
@media print {
  .print\\:hidden {
    display: none;
  }
}
```

### Popup Implementation

```javascript
const generateReceipt = window.confirm(
  "Appointment created successfully! Would you like to generate a receipt now?"
);
if (generateReceipt) {
  navigate(`/dash/operator/receipt/generate/${appointmentId}`);
}
```

## Security Considerations

1. **Authorization**: Only managers can update charges and tax rates
2. **Validation**: Server-side validation prevents invalid values
3. **Audit Trail**: Updates are logged with timestamps
4. **Access Control**: Managers can only edit their own profile
5. **Password Protection**: Password cannot be updated through these endpoints

## Notes

- Updated charges apply only to new appointments
- Existing receipts are not affected by charge/tax updates
- PDF generation uses browser's print dialog
- Popup can be dismissed to skip receipt generation
- Manager profile updates require page refresh to see changes
- Doctor charge updates are immediate
- Tax rate changes affect all new receipts immediately
- Print-to-PDF quality depends on browser settings
