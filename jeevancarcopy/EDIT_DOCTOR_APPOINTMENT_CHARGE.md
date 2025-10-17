# Edit Doctor Appointment Charge Feature

## Overview

This feature allows managers to view and edit the appointment charges for existing doctors. The appointment charge is displayed in the doctor list and can be updated through the edit doctor form.

## Features Implemented

### 1. Display Appointment Charge in Doctor List

**Location:** Doctor List page (`/dash/operator/doctors`)

**Display:**

- Shows appointment charge with rupee symbol (₹)
- Format: "₹500 per consultation"
- Default: ₹200 if not set
- Displayed with a money icon for visual clarity

### 2. Edit Appointment Charge

**Location:** Edit Doctor page (`/dash/operator/doctor/edit/:id`)

**Features:**

- Pre-populated with current appointment charge
- Number input field with validation
- Minimum value: 0
- Required field
- Updates immediately on save

### 3. Backend Support

**Endpoint:** `PUT /api/user/doctor/:id`

**Validation:**

- Ensures charge cannot be negative
- Server-side validation for data integrity
- Returns updated doctor information

## How It Works

### Viewing Appointment Charges

1. **Navigate to Doctor List:**

   ```
   Dashboard → Doctors → View All Doctors
   ```

2. **View Charge:**
   - Each doctor card displays their consultation fee
   - Shows as "₹[amount] per consultation"
   - Default is ₹200 if not set

### Editing Appointment Charges

1. **Access Edit Form:**

   ```
   Doctor List → Click Edit Icon on Doctor Card → Edit Doctor Page
   ```

2. **Update Charge:**

   - Locate "Appointment Charge (₹)" field
   - Enter new amount (e.g., 600)
   - Click "Update Doctor"
   - Success message appears
   - Redirects to doctor list

3. **Verification:**
   - Doctor card now shows updated charge
   - New appointments will use updated fee
   - Receipts will calculate with new charge

## User Interface

### Doctor List Card

```
┌─────────────────────────────────────┐
│ Dr. John Doe                    [✏️] │
│ MBBS, MD                            │
│                                     │
│ 📧 john.doe@example.com            │
│ 📞 9876543210                       │
│ 💰 ₹600 per consultation           │
│                                     │
│ Specialties:                        │
│ [Cardiologist] [Physician]         │
└─────────────────────────────────────┘
```

### Edit Doctor Form

```
┌─────────────────────────────────────┐
│ Edit Doctor Information             │
├─────────────────────────────────────┤
│ Full Name:        [Dr. John Doe   ] │
│ Email:            [john@example.com]│
│ Phone:            [9876543210     ] │
│ Gender:           [Male ▼]          │
│ DOB:              [1980-01-01     ] │
│ Qualification:    [MBBS, MD       ] │
│ Appointment Charge: [600          ] │ ← Editable
│ Address:          [123 Main St    ] │
│ Specialties:      [Multiple Select] │
│                                     │
│ [Cancel]  [Update Doctor]           │
└─────────────────────────────────────┘
```

## Workflow Examples

### Example 1: Update Existing Doctor's Charge

```
Scenario: Dr. Smith's consultation fee increases from ₹500 to ₹700

Steps:
1. Manager navigates to Doctor List
2. Sees Dr. Smith's card showing "₹500 per consultation"
3. Clicks edit icon on Dr. Smith's card
4. Updates "Appointment Charge" field to 700
5. Clicks "Update Doctor"
6. Success message: "Doctor information updated successfully!"
7. Returns to Doctor List
8. Dr. Smith's card now shows "₹700 per consultation"
9. Future receipts will use ₹700 as base charge
```

### Example 2: Set Charge for Doctor Without One

```
Scenario: Dr. Jones was registered without appointment charge

Steps:
1. Manager views Doctor List
2. Dr. Jones shows "₹200 per consultation" (default)
3. Manager edits Dr. Jones
4. Sets "Appointment Charge" to 550
5. Saves changes
6. Dr. Jones now shows "₹550 per consultation"
```

### Example 3: Bulk Review of Charges

```
Scenario: Manager reviews all doctor charges

Steps:
1. Navigate to Doctor List
2. Scroll through all doctor cards
3. Each card displays current consultation fee
4. Identify doctors needing charge updates
5. Edit each doctor individually
6. Update charges as needed
```

## Technical Details

### Data Flow

**Loading Doctor Data:**

```javascript
1. Component mounts
2. Dispatches getAllDoctors()
3. Redux action fetches from API
4. Doctors array includes appointmentCharge field
5. Component displays charge in card
```

**Updating Charge:**

```javascript
1. User edits appointmentCharge field
2. Form state updates with new value
3. User clicks "Update Doctor"
4. Dispatches updateDoctor({ id, data })
5. Redux action sends PUT request
6. Backend validates and updates
7. Returns updated doctor data
8. Redux updates state
9. Component shows success message
10. Navigates back to list
```

### Redux Action

```javascript
export const updateDoctor = createAsyncThunk(
  "updateDoctor",
  async ({ id, data }) => {
    const token = localStorage.getItem("token");
    const res = await fetch(`http://localhost:4000/api/user/doctor/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify(data), // Includes appointmentCharge
    });
    // ... error handling
    return responseData;
  }
);
```

### Backend Validation

```javascript
exports.updateDoctor = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const updateData = req.body;

  // Validate appointment charge
  if (updateData.appointmentCharge !== undefined) {
    if (updateData.appointmentCharge < 0) {
      return next(
        new ErrorHandler("Appointment charge cannot be negative", 400)
      );
    }
  }

  const updatedDoctor = await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).select("-password");

  res.status(200).json({
    success: true,
    doctor: updatedDoctor,
    message: "Doctor information updated successfully",
  });
});
```

## Validation Rules

### Frontend Validation

- **Type:** Number input
- **Minimum:** 0
- **Required:** Yes
- **Step:** Any (allows decimals)

### Backend Validation

- **Cannot be negative:** Returns 400 error
- **Must be a number:** Mongoose schema validation
- **Updates only if provided:** Doesn't overwrite if not in request

## Impact on Other Features

### Receipt Generation

- When generating receipt, system fetches doctor's current charge
- If doctor selected, uses their appointmentCharge
- If no doctor or charge not set, uses default ₹200
- Tax calculated on the appointment charge

### Dashboard Statistics

- Monthly earnings calculated based on appointment charges
- Each appointment contributes its doctor's charge to total
- Accurate financial tracking per doctor

### Appointment Creation

- Appointment creation doesn't store charge
- Charge is fetched at receipt generation time
- Always uses current charge, not historical

## Benefits

1. **Flexibility:** Update charges anytime without system restart
2. **Transparency:** Managers can see all doctor charges at a glance
3. **Accuracy:** Receipts always use current charges
4. **Easy Management:** Simple interface for charge updates
5. **Audit Trail:** Changes are logged with timestamps
6. **No Disruption:** Updates don't affect existing receipts

## Best Practices

1. **Regular Review:** Review doctor charges quarterly
2. **Market Rates:** Keep charges competitive with market rates
3. **Specialty-Based:** Consider specialty when setting charges
4. **Communication:** Inform doctors before changing their charges
5. **Documentation:** Keep records of charge changes
6. **Consistency:** Maintain similar charges for similar specialties

## Notes

- Appointment charge is stored per doctor, not per appointment
- Changing a doctor's charge doesn't affect past receipts
- Default charge is ₹200 if not set
- Charge can include decimals (e.g., ₹550.50)
- Only managers can update doctor charges
- Changes are immediate and reflected in new receipts
- Doctor list shows charges for easy comparison
