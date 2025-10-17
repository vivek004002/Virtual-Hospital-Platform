# Dashboard Stats Implementation - Real-time Data

## Summary

Successfully implemented dynamic real-time data for registered doctors and monthly earnings stats cards.

## Changes Made

### Backend Changes

#### 1. User Controller (`Backend/controller/userController.js`)

- Added `getDashboardStats` function that fetches:
  - Total registered doctors count
  - Monthly appointments count
  - Monthly earnings (appointments × ₹200)
  - Today's appointments count

#### 2. User Routes (`Backend/routes/userRoute.js`)

- Added new endpoint: `GET /api/user/dashboard/stats`
- Protected with `isAuthenticatedUser` middleware

### Frontend Changes

#### 1. Redux Action (`Frontend/src/redux/action/patient.js`)

- Added `getDashboardStats` async thunk to fetch stats from backend

#### 2. Redux Slice (`Frontend/src/redux/slice/dashboardStats.js`)

- Created new slice to manage dashboard stats state
- Handles loading, success, and error states

#### 3. Redux Store (`Frontend/src/redux/store.js`)

- Registered `dashboardStats` reducer

#### 4. Dashboard Component (`Frontend/src/pages/dash/operator/dashboard.jsx`)

- Imported `getDashboardStats` action
- Added stats selector from Redux state
- Dispatches `getDashboardStats()` on component mount
- Updated stat cards to use real-time data:
  - **Today Appointment**: Uses `stats.todayAppointments`
  - **Monthly Earning**: Uses `stats.monthlyEarnings` (₹)
  - **Registered Doctors**: Uses `stats.doctorCount` (changed from "Available Doctor")
  - **General OPD**: Remains static (time display)

## API Endpoint

```
GET http://localhost:4000/api/user/dashboard/stats
Authorization: Bearer <token>
```

### Response Format

```json
{
  "success": true,
  "stats": {
    "doctorCount": 5,
    "monthlyEarnings": 4000,
    "monthlyAppointments": 20,
    "todayAppointments": 3
  }
}
```

## Features

- Real-time data fetching on dashboard load
- Automatic calculation of monthly earnings
- Fallback values to prevent UI breaks
- Proper loading states
- Error handling

## Testing

1. Start backend server
2. Ensure you have registered doctors in the database (type: "doctor")
3. Create some appointments for the current month
4. Login and navigate to dashboard
5. Stats cards should display real-time data

## Notes

- Earnings calculation: Each appointment = ₹200
- Monthly stats are calculated from the start to end of current month
- Today's appointments are calculated from start to end of current day
- All stats update on page refresh/reload
