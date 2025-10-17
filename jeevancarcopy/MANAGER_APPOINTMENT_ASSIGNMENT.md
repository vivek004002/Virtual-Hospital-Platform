# Manager Appointment Assignment Implementation

## Overview

This implementation ensures that appointments are assigned to the manager who creates them, and each manager can only view and manage their own appointments. This provides proper data isolation and accountability for each manager.

## Changes Made

### Backend Changes

#### 1. Appointment Model (`Backend/models/appointModel.js`)

- Already has `managerId` field that references the User model
- This field stores the ID of the manager who created the appointment

#### 2. Patient Controller (`Backend/controller/patientController.js`)

##### Updated Functions:

**a) `newPatientAppointment`**

- Already assigns `managerId: req.user._id` when creating appointments
- Automatically captures the logged-in user's ID as the manager

**b) `getAppointedPatient`**

- Added manager filtering logic
- If the logged-in user is a manager, only returns appointments they created
- Non-manager users (like admins) can see all appointments

**c) `getTodayAppointedPatient`**

- Added manager filtering logic
- Filters today's appointments by manager ID if user is a manager
- Used for dashboard display

**d) `getAppointedPatientDetail`**

- Added manager filtering to appointment detail queries
- Ensures managers can only view details of their own appointments
- Prevents unauthorized access to other managers' appointments

**e) `getPatientDetails`**

- Added manager filtering with access control
- Returns 404 error if manager tries to access another manager's appointment
- Maintains data privacy between managers

#### 3. User Controller (`Backend/controller/userController.js`)

**Updated `getDashboardStats`:**

- Added manager-specific filtering for appointment counts
- Monthly appointments count filtered by manager
- Today's appointments count filtered by manager
- Monthly earnings calculated based on manager's appointments only
- Each manager sees their own statistics

## Features

### Manager-Specific Features

1. **Automatic Assignment**

   - When a manager creates an appointment, they are automatically assigned as the manager
   - Assignment happens transparently using the authenticated user's ID

2. **Data Isolation**

   - Each manager can only see appointments they created
   - Prevents managers from viewing or modifying other managers' appointments
   - Maintains privacy and accountability

3. **Dashboard Statistics**

   - Managers see statistics for only their appointments
   - Today's appointment count (manager-specific)
   - Monthly appointment count (manager-specific)
   - Monthly earnings (calculated from manager's appointments)

4. **Access Control**
   - Attempting to access another manager's appointment returns 404
   - Proper error handling for unauthorized access
   - Secure data boundaries between managers

### Admin/Non-Manager Access

- Users who are not managers (e.g., admins, doctors) can see all appointments
- Provides oversight capability for administrative roles
- Maintains flexibility for different user types

## How It Works

### Appointment Creation Flow

1. Manager logs in and creates an appointment
2. System automatically captures manager's user ID
3. Appointment is saved with `managerId` field set to creator's ID
4. Appointment is now associated with that specific manager

### Appointment Retrieval Flow

1. Manager requests to view appointments
2. System checks user type from authentication token
3. If user is a manager, adds `managerId` filter to query
4. Only appointments created by that manager are returned
5. Non-manager users receive all appointments (no filter applied)

### Dashboard Statistics Flow

1. Manager views dashboard
2. System fetches user details from authentication token
3. Applies manager filter to appointment count queries
4. Returns statistics specific to that manager's appointments
5. Displays personalized metrics on dashboard

## API Behavior

### Filtered Endpoints (Manager-Specific)

#### Get Appointed Patients

```
GET /api/v1/appointments
- Managers: Returns only their appointments
- Non-managers: Returns all appointments
```

#### Get Today's Appointments

```
GET /api/v1/appointments/today
- Managers: Returns only their today's appointments
- Non-managers: Returns all today's appointments
```

#### Get Appointment Details

```
GET /api/v1/appointment/:id
- Managers: Returns appointment only if they created it
- Non-managers: Returns any appointment
- Returns 404 if manager tries to access another's appointment
```

#### Dashboard Stats

```
GET /api/v1/dashboard/stats
- Managers: Statistics based on their appointments only
- Non-managers: Statistics based on all appointments
```

## Database Schema

### Appointment Model - Manager Reference

```javascript
managerId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
}
```

## Security Considerations

1. **Authentication Required**: All endpoints require valid authentication token
2. **Automatic Assignment**: Manager ID is taken from authenticated user, not from request body
3. **Query Filtering**: Manager filter is applied at database query level
4. **Access Control**: Proper error handling prevents unauthorized access
5. **Data Privacy**: Each manager's data is isolated from others

## Benefits

1. **Accountability**: Clear tracking of who created each appointment
2. **Data Privacy**: Managers cannot access each other's appointments
3. **Accurate Metrics**: Each manager sees their own performance statistics
4. **Scalability**: System supports multiple managers working independently
5. **Audit Trail**: Manager ID provides audit trail for appointments

## Testing Scenarios

### Test Case 1: Manager Creates Appointment

- Manager A logs in and creates an appointment
- Appointment should have Manager A's ID in managerId field
- Manager A should see this appointment in their list

### Test Case 2: Manager Views Appointments

- Manager A logs in and views appointments
- Should only see appointments they created
- Should not see Manager B's appointments

### Test Case 3: Manager Views Dashboard

- Manager A logs in and views dashboard
- Statistics should reflect only Manager A's appointments
- Counts and earnings should be specific to Manager A

### Test Case 4: Unauthorized Access

- Manager A tries to access Manager B's appointment by ID
- Should receive 404 error
- Should not be able to view the appointment details

### Test Case 5: Admin Access

- Admin user logs in and views appointments
- Should see all appointments from all managers
- Should have full visibility for oversight

## Notes

- Manager assignment is automatic and cannot be manually changed
- The system uses the authenticated user's ID from the JWT token
- Manager filtering is applied consistently across all relevant endpoints
- Non-manager users maintain full access for administrative purposes
- The implementation maintains backward compatibility with existing code
