# Receipts and Earnings Tracking System

## Overview

This feature provides a comprehensive view of all receipts and earnings with filtering capabilities, downloadable receipts, and quick access from appointments.

## Features Implemented

### 1. Receipts & Earnings Page

**Location:** `/dash/operator/receipts`

**Features:**

- Total earnings display (all-time or filtered)
- Total receipts count
- Average receipt amount
- Date-based filtering
- Detailed receipts table
- Quick download/view access

### 2. Dashboard Receipt Actions

**Location:** Dashboard appointments table

**Features:**

- "Receipt" button for appointments without receipt
- "View" button for appointments with receipt
- Quick navigation to generate or view receipts

### 3. Earnings Summary Cards

**Display:**

- Total Earnings (green card)
- Total Receipts count (blue card)
- Average Receipt amount (purple card)
- Dynamic updates based on filters

### 4. Receipts Table

**Columns:**

- Receipt Number
- Date
- Patient Name
- Doctor Name
- Amount
- Payment Status
- Actions (View/Download)

## User Interface

### Receipts & Earnings Page

```
┌─────────────────────────────────────────────────────────┐
│ Receipts & Earnings                                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐   │
│ │Total Earnings│ │Total Receipts│ │Avg Receipt   │   │
│ │  ₹12,450.00  │ │      15      │ │   ₹830.00    │   │
│ │  All time    │ │  All time    │ │Per transaction│   │
│ └──────────────┘ └──────────────┘ └──────────────┘   │
│                                                         │
│ Filter by Date: [2025-01-15] [Clear Filter]           │
│                                                         │
│ ┌─────────────────────────────────────────────────────┐│
│ │Receipt# │Date      │Patient  │Doctor  │Amount│Action││
│ ├─────────────────────────────────────────────────────┤│
│ │RCP-001  │15/01/25  │John Doe │Dr.Smith│₹600  │View ││
│ │RCP-002  │15/01/25  │Jane Doe │General │₹200  │View ││
│ │RCP-003  │15/01/25  │Bob Lee  │Dr.Jones│₹550  │View ││
│ └─────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────┘
```

### Dashboard with Receipt Actions

```
┌──────────────────────────────────────────────────────────┐
│ Today's Appointments                                     │
├──────────────────────────────────────────────────────────┤
│Patient  │Age│Doctor   │Category │Duration│Actions       │
├──────────────────────────────────────────────────────────┤
│John Doe │45 │Dr.Smith │Cardio   │2 days  │[Join][Receipt]│
│Jane Doe │30 │General  │Dentist  │1 day   │[Join][View]  │
└──────────────────────────────────────────────────────────┘
```

## Workflows

### Workflow 1: View All Earnings

```
Steps:
1. Navigate to Receipts & Earnings from sidebar
2. View summary cards showing:
   - Total Earnings: ₹12,450.00
   - Total Receipts: 15
   - Average: ₹830.00
3. Scroll through receipts table
4. Click "View/Download" on any receipt
```

### Workflow 2: Filter by Date

```
Steps:
1. Go to Receipts & Earnings page
2. Select date from date picker (e.g., 2025-01-15)
3. Summary cards update to show:
   - Total Earnings for that date
   - Receipts count for that date
   - Average for that date
4. Table shows only receipts from selected date
5. Click "Clear Filter" to see all receipts
```

### Workflow 3: Generate Receipt from Dashboard

```
Steps:
1. View Today's Appointments on dashboard
2. See appointment without receipt
3. Click "Receipt" button
4. Redirected to Generate Receipt page
5. Fill details and generate
6. Button changes to "View"
```

### Workflow 4: View Existing Receipt

```
Steps:
1. Dashboard shows appointment with receipt
2. Click "View" button
3. Opens receipt details page
4. Can print or download PDF
```

### Workflow 5: Download Multiple Receipts

```
Steps:
1. Go to Receipts & Earnings
2. Filter by date if needed
3. Click "View/Download" on each receipt
4. Receipt opens in new view
5. Click "Download PDF"
6. Save to desired location
```

## Technical Details

### Receipts List Component

```javascript
// Fetch all receipts
const fetchReceipts = async () => {
  const { data } = await axios.get("http://localhost:4000/api/receipts", {
    headers: { Authorization: token },
  });
  setReceipts(data.receipts);
};

// Calculate total earnings
const calculateTotalEarnings = () => {
  const total = filteredReceipts.reduce(
    (sum, receipt) => sum + receipt.totalAmount,
    0
  );
  setTotalEarnings(total);
};

// Filter by date
const filteredReceipts = filterDate
  ? receipts.filter((receipt) => {
      const receiptDate = new Date(receipt.receiptDate)
        .toISOString()
        .split("T")[0];
      return receiptDate === filterDate;
    })
  : receipts;
```

### Dashboard Receipt Buttons

```javascript
// Show "Receipt" button if no receipt exists
{
  !x?.receiptId && (
    <button
      onClick={() => navigate(`/dash/operator/receipt/generate/${x._id}`)}
    >
      Receipt
    </button>
  );
}

// Show "View" button if receipt exists
{
  x?.receiptId && (
    <button onClick={() => navigate(`/dash/operator/receipt/${x.receiptId}`)}>
      View
    </button>
  );
}
```

## API Endpoints

### Get All Receipts

```
GET /api/receipts
Authorization: Required
Response: {
  success: true,
  count: 15,
  receipts: [
    {
      _id: "...",
      receiptNumber: "RCP-12345678-001",
      receiptDate: "2025-01-15T10:30:00Z",
      patientName: "John Doe",
      doctorId: { name: "Dr. Smith" },
      totalAmount: 600,
      paymentStatus: "paid"
    },
    ...
  ]
}
```

## Features Breakdown

### Summary Cards

**Total Earnings Card:**

- Shows sum of all receipt amounts
- Updates based on date filter
- Green gradient background
- Displays "All time" or specific date

**Total Receipts Card:**

- Shows count of receipts
- Updates based on date filter
- Blue gradient background
- Displays total number

**Average Receipt Card:**

- Calculates average amount per receipt
- Formula: Total Earnings / Total Receipts
- Purple gradient background
- Shows "Per transaction"

### Date Filter

**Functionality:**

- HTML5 date input
- Filters receipts by exact date match
- Updates all cards and table
- "Clear Filter" button to reset
- Preserves original data

### Receipts Table

**Features:**

- Sortable columns
- Hover effects on rows
- Color-coded amounts (green)
- Status badges
- Responsive design
- Action buttons

### Dashboard Integration

**Receipt Button:**

- Only shows if appointment has no receipt
- Green background
- Navigates to generate receipt page
- Passes appointment ID

**View Button:**

- Only shows if appointment has receipt
- Violet background
- Navigates to view receipt page
- Passes receipt ID

## Benefits

1. **Financial Tracking**: Complete overview of earnings
2. **Date Filtering**: Analyze earnings by specific dates
3. **Quick Access**: Generate/view receipts from dashboard
4. **Comprehensive View**: All receipts in one place
5. **Easy Download**: One-click access to receipt PDFs
6. **Real-time Updates**: Earnings update as receipts are generated
7. **Manager-Specific**: Each manager sees only their receipts

## Calculations

### Total Earnings

```javascript
Total = Sum of all receipt.totalAmount
Example: ₹600 + ₹200 + ₹550 = ₹1,350
```

### Average Receipt

```javascript
Average = Total Earnings / Number of Receipts
Example: ₹1,350 / 3 = ₹450
```

### Filtered Earnings

```javascript
Filtered Total = Sum of receipts matching date filter
Example: For 2025-01-15: ₹600 + ₹550 = ₹1,150
```

## Use Cases

### Use Case 1: Daily Earnings Report

```
Manager wants to see today's earnings:
1. Go to Receipts & Earnings
2. Select today's date
3. View total earnings for today
4. See list of all today's receipts
5. Download receipts for accounting
```

### Use Case 2: Monthly Reconciliation

```
Manager needs monthly report:
1. Go to Receipts & Earnings
2. Note total earnings (all time)
3. Filter by each day of month
4. Record daily totals
5. Verify against bank deposits
```

### Use Case 3: Quick Receipt Generation

```
Patient pays after appointment:
1. Manager on dashboard
2. Sees appointment in table
3. Clicks "Receipt" button
4. Generates receipt immediately
5. Prints for patient
```

### Use Case 4: Receipt Verification

```
Patient requests receipt copy:
1. Manager goes to Receipts & Earnings
2. Searches by date or patient name
3. Finds receipt in table
4. Clicks "View/Download"
5. Prints duplicate copy
```

## Notes

- All amounts displayed with 2 decimal places
- Receipts filtered by manager (each sees only their own)
- Date filter uses exact date matching
- Receipt numbers are unique and auto-generated
- Payment status always "PAID" (cash only)
- Earnings calculated in real-time
- No historical data modification
- Receipts cannot be deleted (audit trail)
- PDF download uses browser print functionality
- Mobile-responsive design for all views
