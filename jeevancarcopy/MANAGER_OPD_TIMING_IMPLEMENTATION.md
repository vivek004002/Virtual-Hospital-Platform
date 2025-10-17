# Manager OPD Timing Implementation

## Overview

This implementation adds custom OPD (Outpatient Department) timings for managers and provides a separate registration interface for managers.

## Changes Made

### Backend Changes

#### 1. User Model (`Backend/models/userModel.js`)

- Added `opdTimings` field to the user schema with `startTime` and `endTime` properties
- This allows each manager to have custom OPD working hours

#### 2. User Controller (`Backend/controller/userController.js`)

- Updated `registerUser` to accept and store `opdTimings` for managers
- Added `getAllManagers` function to retrieve all managers
- Added `updateManager` function to update manager information including OPD timings

#### 3. User Routes (`Backend/routes/userRoute.js`)

- Added `GET /api/v1/managers` route to fetch all managers
- Added `PUT /api/v1/manager/:id` route to update manager information

### Frontend Changes

#### 1. New Component: Register Manager (`Frontend/src/pages/dash/operator/registerManager.jsx`)

- Created a dedicated component for registering managers
- Includes fields for:
  - Basic information (name, email, phone, gender, DOB, address)
  - Qualification
  - OPD Start Time (time picker)
  - OPD End Time (time picker)
  - Password
- Automatically sets type to "manager"

#### 2. Updated Register Staff Component (`Frontend/src/pages/dash/operator/registerStaff.jsx`)

- Renamed to focus on doctor registration only
- Removed role selection dropdown
- Always registers as "doctor" type
- Kept specialty selection for doctors
- Updated UI labels to reflect "Register Doctor"

#### 3. Sidebar Navigation (`Frontend/src/components/elements/Sidebar.jsx`)

- Updated "Doctors" menu to include three options:
  - View All Doctors
  - Register Doctor
  - Register Manager

#### 4. Routing (`Frontend/src/App.jsx` and `Frontend/src/pages/index.js`)

- Added route `/dash/operator/manager/register` for RegisterManager component
- Exported RegisterManager component from pages index

## Features

### Manager-Specific Features

1. Custom OPD timings for each manager
2. Separate registration flow from doctors
3. Time picker inputs for start and end times
4. Validation to ensure all required fields are filled

### API Endpoints

#### Register Manager

```
POST /api/v1/register
Body: {
  name, email, phone, gender, dob, address, qualification, password,
  type: "manager",
  opdTimings: { startTime: "09:00", endTime: "17:00" }
}
```

#### Get All Managers

```
GET /api/v1/managers
```

#### Update Manager

```
PUT /api/v1/manager/:id
Body: { opdTimings: { startTime: "10:00", endTime: "18:00" }, ... }
```

## Usage

### Registering a Manager

1. Navigate to Dashboard
2. Click on "Doctors" in the sidebar
3. Select "Register Manager"
4. Fill in all required fields including OPD timings
5. Submit the form

### Registering a Doctor

1. Navigate to Dashboard
2. Click on "Doctors" in the sidebar
3. Select "Register Doctor"
4. Fill in all required fields including medical specialties
5. Submit the form

## Database Schema

### User Model - OPD Timings Field

```javascript
opdTimings: {
  startTime: {
    type: String,
    default: "",
  },
  endTime: {
    type: String,
    default: "",
  },
}
```

## Dashboard Display

### OPD Timings Card

- The dashboard now shows the logged-in manager's OPD timings in a stats card
- Card title changes to "My OPD Timings" for managers (shows "General OPD" for others)
- Time is displayed in 12-hour format (e.g., "9:00 AM - 5:00 PM")
- Shows "Not Set" if manager hasn't configured OPD timings yet
- Backend automatically fetches the current user's OPD timings via `getDashboardStats`
- Time format is automatically converted from 24-hour to 12-hour AM/PM format

## Notes

- OPD timings are stored in 24-hour format (HH:MM) in the database
- Display format is automatically converted to 12-hour AM/PM format on the frontend
- Only managers have OPD timings; doctors don't need this field
- The time inputs use HTML5 time picker for better UX
- All manager operations require authentication and manager role authorization
- Each manager sees their own OPD timings on the dashboard
