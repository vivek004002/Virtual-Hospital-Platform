import React from "react";

const ReceiptTemplate = ({ receipt }) => {
  if (!receipt) return null;

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg border-2 border-gray-200">
      {/* Header */}
      <div className="text-center border-b-2 border-gray-300 pb-4 mb-6 bg-gradient-to-r from-violet to-purple-600 text-white p-6 rounded-t-lg -mx-8 -mt-8">
        <h2 className="text-3xl font-bold">JeevanCare</h2>
        <p className="text-sm mt-1 opacity-90">Medical Receipt</p>
      </div>

      {/* Receipt Info */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-sm text-gray-600">Receipt Number</p>
          <p className="font-semibold text-lg">{receipt.receiptNumber}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Date</p>
          <p className="font-semibold text-lg">
            {new Date(receipt.receiptDate).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Patient Details */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-3 text-lg border-b pb-2">
          Patient Details
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-sm text-gray-600">Name</p>
            <p className="font-medium text-gray-900">{receipt.patientName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Phone</p>
            <p className="font-medium text-gray-900">{receipt.patientPhone}</p>
          </div>
        </div>
      </div>

      {/* Doctor Details */}
      {receipt.doctorId && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-gray-800 mb-3 text-lg border-b pb-2">
            Doctor Details
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="font-medium text-gray-900">
                {receipt.doctorId.name}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Specialty</p>
              <p className="font-medium text-gray-900">
                {receipt.doctorId.specialty?.join(", ") || "General"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Bill Details */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 mb-3 text-lg border-b-2 pb-2">
          Bill Details
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-700">Appointment Charge</span>
            <span className="font-medium text-gray-900">
              ₹{receipt.appointmentCharge.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-700">Tax ({receipt.taxRate}%)</span>
            <span className="font-medium text-gray-900">
              ₹{receipt.taxAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-lg font-bold bg-violet text-white p-3 rounded-lg mt-3">
            <span>Total Amount</span>
            <span>₹{receipt.totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold bg-green-100 text-green-800 p-3 rounded-lg border-2 border-green-300">
            <span>Amount Paid (Cash)</span>
            <span>₹{receipt.amountPaid.toFixed(2)}</span>
          </div>
          {receipt.amountPaid > receipt.totalAmount && (
            <div className="flex justify-between text-blue-700 bg-blue-100 p-3 rounded-lg border border-blue-300">
              <span>Change</span>
              <span className="font-semibold">
                ₹{(receipt.amountPaid - receipt.totalAmount).toFixed(2)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Payment Status */}
      <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-green-800 text-lg">
            Payment Status
          </span>
          <span className="px-4 py-2 bg-green-500 text-white rounded-full text-sm font-bold uppercase">
            {receipt.paymentStatus}
          </span>
        </div>
      </div>

      {/* Manager Details */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-2">Issued By</h3>
        <p className="font-medium text-gray-900">{receipt.managerId.name}</p>
        <p className="text-sm text-gray-600">{receipt.managerId.email}</p>
      </div>

      {/* Footer */}
      <div className="text-center text-sm text-gray-600 border-t-2 pt-4 mt-6">
        <p className="font-medium">Thank you for choosing JeevanCare</p>
        <p className="mt-1 text-xs">This is a computer-generated receipt</p>
      </div>
    </div>
  );
};

export default ReceiptTemplate;
