import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const ReceiptsList = () => {
  const [receipts, setReceipts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterDate, setFilterDate] = useState("");
  const [totalEarnings, setTotalEarnings] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetchReceipts();
  }, []);

  useEffect(() => {
    calculateTotalEarnings();
  }, [receipts, filterDate]);

  const fetchReceipts = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get("http://localhost:4000/api/receipts", {
        headers: { Authorization: token },
      });
      setReceipts(data.receipts || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch receipts");
    } finally {
      setIsLoading(false);
    }
  };

  const calculateTotalEarnings = () => {
    let filtered = receipts;

    if (filterDate) {
      filtered = receipts.filter((receipt) => {
        const receiptDate = new Date(receipt.receiptDate)
          .toISOString()
          .split("T")[0];
        return receiptDate === filterDate;
      });
    }

    const total = filtered.reduce(
      (sum, receipt) => sum + receipt.totalAmount,
      0
    );
    setTotalEarnings(total);
  };

  const filteredReceipts = filterDate
    ? receipts.filter((receipt) => {
        const receiptDate = new Date(receipt.receiptDate)
          .toISOString()
          .split("T")[0];
        return receiptDate === filterDate;
      })
    : receipts;

  const handleDownloadReceipt = (receiptId) => {
    navigate(`/dash/operator/receipt/${receiptId}`);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 rounded-full animate-spin border-y-8 border-solid border-green-500 border-t-transparent shadow-md"></div>
      </div>
    );
  }

  return (
    <div className="mx-4 sm:mx-8 my-4">
      <div className="flex justify-between items-center my-5">
        <p className="font-IBM font-semibold text-lg text-sidebar-font">
          Receipts & Earnings
        </p>
      </div>

      {/* Earnings Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white shadow-lg">
          <p className="text-sm opacity-90">Total Earnings</p>
          <p className="text-3xl font-bold mt-2">₹{totalEarnings.toFixed(2)}</p>
          <p className="text-xs mt-2 opacity-75">
            {filterDate ? `For ${filterDate}` : "All time"}
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white shadow-lg">
          <p className="text-sm opacity-90">Total Receipts</p>
          <p className="text-3xl font-bold mt-2">{filteredReceipts.length}</p>
          <p className="text-xs mt-2 opacity-75">
            {filterDate ? `For ${filterDate}` : "All time"}
          </p>
        </div>

        <div className="bg-gradient-to-r from-violet to-purple-600 rounded-lg p-6 text-white shadow-lg">
          <p className="text-sm opacity-90">Average Receipt</p>
          <p className="text-3xl font-bold mt-2">
            ₹
            {filteredReceipts.length > 0
              ? (totalEarnings / filteredReceipts.length).toFixed(2)
              : "0.00"}
          </p>
          <p className="text-xs mt-2 opacity-75">Per transaction</p>
        </div>
      </div>

      {/* Filter */}
      <div className="mb-6 flex gap-4 items-center">
        <label className="text-sm font-medium text-sidebar-font">
          Filter by Date:
        </label>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet p-2.5"
        />
        {filterDate && (
          <button
            onClick={() => setFilterDate("")}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            Clear Filter
          </button>
        )}
      </div>

      {/* Receipts Table */}
      {filteredReceipts.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Receipt #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Doctor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredReceipts.map((receipt) => (
                <tr key={receipt._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {receipt.receiptNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(receipt.receiptDate).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {receipt.patientName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {receipt.doctorId?.name || "General"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                    ₹{receipt.totalAmount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {receipt.paymentStatus.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={() => handleDownloadReceipt(receipt._id)}
                      className="text-violet hover:text-violet/80 font-medium"
                    >
                      View/Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500 mb-2">
            {filterDate
              ? "No receipts found for this date"
              : "No receipts generated yet"}
          </p>
          <button
            onClick={() =>
              navigate("/dash/operator/patient/create-appointment")
            }
            className="px-4 py-2 bg-violet text-white rounded hover:bg-violet/90 mt-4"
          >
            Create Appointment
          </button>
        </div>
      )}
    </div>
  );
};

export default ReceiptsList;
