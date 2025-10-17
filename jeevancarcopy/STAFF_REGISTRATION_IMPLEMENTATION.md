# Staff Registration Implementation (Doctor & Manager)

## Summary

Successfully implemented a staff registration page for registering doctors and managers with role-based access.

## Changes Made

### Frontend Changes

#### 1. New Component (`Frontend/src/pages/dash/operator/registerStaff.jsx`)

Created a comprehensive registration form for staff members with:

- Full Name
- Email
- Phone Number
- Gender
- Date of Birth
- Role (Doctor/Manager)
- Address
- Qualification
- Password

Features:

- Form validation
- Loading states
- Toast notifications for success/error
- Consistent styling with existing patient registration
- Auto-reset form on successful registration

#### 2. Redux Action (`Frontend/src/redux/action/auth.js`)

- Added `registerStaff` async thunk
- Sends POST request to `/api/user/register`
- Includes authentication token in headers

#### 3. Redux Slice (`Frontend/src/redux/slice/auth.js`)

- Added state management for staff registration
- New state properties:
  - `registerMessage`: Success message
  - `registerError`: Error message
- New reducers:
  - `clearRegisterStaffError`: Clears error messages
  - `clearRegisterStaffMsg`: Clears success messages
- Extra reducers for handling async states (pending, fulfilled, rejected)

#### 4. Routing (`Frontend/src/App.jsx`)

- Added route: `/dash/operator/staff/register`
- Imported and exported `RegisterStaff` component

#### 5. Navigation (`Frontend/src/components/elements/Sidebar.jsx`)

- Added "Staff" menu item for managers only
- Icon: User-plus SVG
- Direct link to staff registration page
- Only visible to users with `type: "manager"`

#### 6. Pages Index (`Frontend/src/pages/index.js`)

- Exported `RegisterStaff` component for easy imports

## Access Control

### Manager Role

Managers can see and access:

- Dashboard
- Patient Management (Create Register, Create Appointment, Appointment, Profile)
- **Staff Registration** (NEW)
- Logout

### Doctor Role

Doctors can see and access:

- Dashboard
- Patient Management (Appointment, Profile only)
- Logout

## API Endpoint Used

```
POST http://localhost:4000/api/user/register
Authorization: Bearer <token>
Content-Type: application/json
```

### Request Body

```json
{
  "name": "Dr. John Doe",
  "email": "john.doe@example.com",
  "phone": "1234567890",
  "gender": "male",
  "dob": "1985-05-15",
  "type": "doctor",
  "address": "123 Medical Street, City",
  "qualification": "MBBS, MD",
  "password": "securepassword123"
}
```

### Response Format

```json
{
  "success": true,
  "user": {
    "_id": "...",
    "name": "Dr. John Doe",
    "email": "john.doe@example.com",
    "type": "doctor",
    ...
  },
  "token": "jwt_token_here"
}
```

## Features

### Form Validation

- All fields are required
- Email format validation
- Phone number accepts only digits
- Password minimum length: 6 characters
- Date picker for DOB

### User Experience

- Loading spinner during submission
- Success toast notification
- Error toast notification
- Form auto-resets after successful registration
- Consistent styling with existing forms

### Security

- Password field (hidden input)
- Authentication required (token-based)
- Only managers can access this page

## Navigation Path

For managers:

1. Login to the system
2. Navigate to sidebar
3. Click on "Staff" menu item
4. Fill in the registration form
5. Select role (Doctor or Manager)
6. Submit the form

## Testing Steps

1. Login as a manager
2. Navigate to `/dash/operator/staff/register`
3. Fill in all required fields
4. Select role (Doctor or Manager)
5. Submit the form
6. Verify success toast appears
7. Check that form resets
8. Verify new staff member can login
9. Check dashboard stats update with new doctor count (if doctor was registered)

## Notes

- Only managers have access to staff registration
- Doctors registered through this form will appear in the "Registered Doctors" count on the dashboard
- Each staff member gets a unique email and can login independently
- Password is hashed on the backend before storage
- Phone numbers must be exactly 10 digits
- The backend already has the registration endpoint, no backend changes were needed
