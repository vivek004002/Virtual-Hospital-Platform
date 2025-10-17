# Doctor Assignment by Medical Category

## Overview

This feature allows managers to assign specific doctors to appointments based on the patient's medical category. The system intelligently filters and suggests doctors whose specialties match the selected medical category.

## Features Implemented

### 1. Doctor Assignment During Appointment Creation

**Location:** Create Appointment page (`/dash/operator/patient/create-appointment`)

**Features:**

- Dropdown to select doctor (optional)
- Automatically filters doctors by medical category
- Shows doctor name, specialties, and consultation fee
- Option to create appointment without specific doctor (General)

### 2. Smart Doctor Filtering

**Logic:**

- When manager selects a medical category, system filters doctors
- Shows only doctors whose specialties match the category
- If no match found, shows all doctors with a notice
- Real-time filtering as category changes

### 3. Appointment Display with Doctor Information

**Location:** Dashboard appointments table

**Display:**

- Shows assigned doctor name in appointments list
- Displays "General" if no specific doctor assigned
- Doctor name highlighted in violet color

### 4. Backend Support

**Model:** Appointment model includes `doctorId` field
**Validation:** Ensures selected doctor exists and is valid
**Population:** Doctor information populated in API responses

## How It Works

### Creating Appointment with Doctor Assignment

1. **Navigate to Create Appointment:**

   ```
   Dashboard → Patient → Create Appointment
   ```

2. **Fill Patient Details:**

   - Search and select patient
   - Enter phone, age

3. **Select Medical Category:**

   - Choose from dropdown (e.g., "Cardiologist")
   - System automatically filters doctors

4. **Assign Doctor:**

   - Dropdown shows filtered doctors
   - Format: "Dr. Name - Specialty (₹Fee)"
   - Select specific doctor or leave as "General"

5. **Complete Appointment:**
   - Fill duration
   - Submit
   - Doctor is assigned to appointment

### Viewing Assigned Doctors

1. **Dashboard View:**

   ```
   Dashboard → Today's Appointments Table
   ```

2. **Doctor Column:**
   - Shows assigned doctor name
   - Or "General" if no doctor assigned
   - Color-coded for easy identification

## User Interface

### Create Appointment Form

```
┌─────────────────────────────────────────────┐
│ Patient Appointment                         │
├─────────────────────────────────────────────┤
│ Patient Name:    [John Doe            ]     │
│ Phone:           [9876543210          ]     │
│ Age:             [45                  ]     │
│                                             │
│ Medical Category: [Cardiologist ▼]          │
│                                             │
│ Assign Doctor:   [Select Doctor ▼]          │ ← New Field
│   ├─ No specific doctor (General)          │
│   ├─ Dr. Smith - Cardiologist (₹600)       │
│   └─ Dr. Jones - Cardiologist (₹550)       │
│                                             │
│ ✓ 2 doctor(s) available for Cardiologist   │ ← Feedback
│                                             │
│ Duration:        [2 days              ]     │
│                                             │
│ [Create Appointment]                        │
└─────────────────────────────────────────────┘
```

### Dashboard Appointments Table

```
┌──────────────────────────────────────────────────────────────┐
│ Sl | Patient  | Age | Assigned Doctor | Category | Duration │
├──────────────────────────────────────────────────────────────┤
│ 1  | John Doe | 45  | Dr. Smith      | Cardio   | 2 days   │
│ 2  | Jane Doe | 30  | General        | Dentist  | 1 day    │
│ 3  | Bob Lee  | 55  | Dr. Jones      | Cardio   | 3 days   │
└──────────────────────────────────────────────────────────────┘
```

## Workflow Examples

### Example 1: Assign Cardiologist

```
Scenario: Patient with heart problem needs cardiologist

Steps:
1. Manager creates appointment
2. Selects "Cardiologist" as medical category
3. System filters and shows:
   - Dr. Smith - Cardiologist (₹600)
   - Dr. Jones - Cardiologist, Physician (₹550)
4. Manager selects Dr. Smith
5. Appointment created with Dr. Smith assigned
6. Dashboard shows "Dr. Smith" in Assigned Doctor column
```

### Example 2: General Appointment

```
Scenario: Routine checkup, no specific doctor needed

Steps:
1. Manager creates appointment
2. Selects "Physicians" as medical category
3. Leaves doctor dropdown as "No specific doctor (General)"
4. Appointment created without specific doctor
5. Dashboard shows "General" in Assigned Doctor column
```

### Example 3: No Matching Specialist

```
Scenario: Selected category has no matching doctors

Steps:
1. Manager selects "Infectious Disease Specialist"
2. System shows: "No specialists found for Infectious Disease Specialist"
3. Dropdown shows all available doctors
4. Manager can select any doctor or leave as General
5. Appointment created with selected option
```

### Example 4: Multiple Specialties Match

```
Scenario: Doctor has multiple specialties

Steps:
1. Manager selects "Cardiologist"
2. Dr. Jones appears (has Cardiologist + Physician)
3. Manager selects Dr. Jones
4. Appointment assigned to Dr. Jones
5. Receipt generation uses Dr. Jones' fee (₹550)
```

## Technical Details

### Data Flow

**Doctor Filtering:**

```javascript
1. User selects medical category
2. useEffect triggers with category change
3. Filters doctors array:
   - Checks each doctor's specialty array
   - Case-insensitive matching
   - Partial match support
4. Updates filteredDoctors state
5. Dropdown re-renders with filtered list
```

**Appointment Creation:**

```javascript
1. Form submitted with doctorId (or null)
2. Redux action sends data to backend
3. Backend validates doctor exists
4. Creates appointment with doctorId
5. Returns appointment data
6. Frontend shows success message
```

### Backend Validation

```javascript
// Validate doctor if provided
if (doctorId) {
  const doctor = await User.findById(doctorId);
  if (!doctor || doctor.type !== "doctor") {
    return next(new ErrorHandler("Invalid doctor selected", 400));
  }
}
```

### Doctor Population

```javascript
// Populate doctor information in queries
Appointment.find(queryFilter).populate(
  "doctorId",
  "name specialty appointmentCharge"
);
```

### Filtering Logic

```javascript
const filtered = doctors.filter((doctor) =>
  doctor.specialty?.some(
    (spec) =>
      spec.toLowerCase().includes(category) ||
      category.includes(spec.toLowerCase())
  )
);
```

## Database Schema

### Appointment Model

```javascript
{
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,
  }
}
```

## API Endpoints

### Create Appointment with Doctor

```
POST /api/patient/appointment/new
Body: {
  name: "John Doe",
  phone: "9876543210",
  age: "45",
  problemCategory: "Cardiologist",
  problemDuration: "2 days",
  doctorId: "doctor_id_here" // Optional
}
```

### Get Appointments (with Doctor Info)

```
GET /api/patient/appointment/today
Response: {
  appointedPatients: [
    {
      name: "John Doe",
      doctorId: {
        _id: "...",
        name: "Dr. Smith",
        specialty: ["Cardiologist"],
        appointmentCharge: 600
      },
      ...
    }
  ]
}
```

## Benefits

1. **Better Care**: Patients see specialists for their conditions
2. **Efficiency**: Quick doctor assignment during appointment creation
3. **Smart Filtering**: Only relevant doctors shown for each category
4. **Flexibility**: Option to create general appointments
5. **Transparency**: Clear display of assigned doctors
6. **Accurate Billing**: Receipt uses assigned doctor's fee

## Validation Rules

### Frontend

- Doctor selection is optional
- Category must be selected first
- Shows feedback on available doctors

### Backend

- Validates doctor exists if provided
- Ensures doctor type is "doctor"
- Allows null doctorId for general appointments

## Impact on Other Features

### Receipt Generation

- If appointment has assigned doctor, uses their fee
- If no doctor assigned, uses default ₹200
- Doctor name shown on receipt if assigned

### Dashboard Statistics

- Can track appointments per doctor
- Analyze doctor workload
- Monitor specialty-wise appointments

### Future Enhancements

- Doctor availability checking
- Appointment scheduling by doctor
- Doctor-specific appointment slots
- Patient-doctor history tracking

## Notes

- Doctor assignment is optional
- Filtering is case-insensitive
- Supports partial specialty matching
- Multiple specialties per doctor supported
- General appointments don't require specific doctor
- Assigned doctor shown in all appointment views
- Doctor fee automatically used in receipts
