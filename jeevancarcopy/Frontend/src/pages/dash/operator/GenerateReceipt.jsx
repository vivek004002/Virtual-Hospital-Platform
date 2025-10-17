import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

const GenerateReceipt = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const { authData } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    doctorId: "",
    amountPaid: "",
  });
  const [doctors, setDoctors] = useState([]);
  const [appointment, setAppointment] = useState(null);
  const [calculatedAmount, setCalculatedAmount] = useState({
    appointmentCharge: 200,
    taxRate: 0,
    taxAmount: 0,
    totalAmount: 200,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchAppointment();
    fetchDoctors();
  }, [appointmentId]);

  useEffect(() => {
    if (authData?.taxRate && appointment) {
      // Calculate based on appointment's doctor or default
      const charge = appointment.doctorId?.appointmentCharge || 200;
      calculateAmount(charge, authData.taxRate);
    }
  }, [authData, appointment]);

  const fetchAppointment = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get(
        `http://localhost:4000/api/patient/appointment/${appointmentId}`,
        {
          headers: { Authorization: token },
        }
      );
      setAppointment(data.appointment);

      // Pre-select doctor if assigned to appointment
      if (data.appointment.doctorId) {
        setFormData((prev) => ({
          ...prev,
          doctorId: data.appointment.doctorId._id,
        }));
      }
    } catch (error) {
      console.error("Error fetching appointment:", error);
      toast.error("Failed to load appointment details");
    }
  };

  const fetchDoctors = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get(
        "http://localhost:4000/api/user/doctors",
        {
          headers: { Authorization: token },
        }
      );
      setDoctors(data.doctors || []);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  const calculateAmount = (charge, taxRate) => {
    const taxAmount = (charge * taxRate) / 100;
    const totalAmount = charge + taxAmount;
    setCalculatedAmount({
      appointmentCharge: charge,
      taxRate,
      taxAmount: taxAmount.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
    });
  };

  const handleDoctorChange = (e) => {
    const doctorId = e.target.value;
    setFormData({ ...formData, doctorId });

    if (doctorId) {
      const selectedDoctor = doctors.find((d) => d._id === doctorId);
      if (selectedDoctor) {
        const charge = selectedDoctor.appointmentCharge || 200;
        calculateAmount(charge, authData?.taxRate || 0);
      }
    } else {
      calculateAmount(200, authData?.taxRate || 0);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      parseFloat(formData.amountPaid) < parseFloat(calculatedAmount.totalAmount)
    ) {
      toast.error(
        `Insufficient payment. Total amount: ₹${calculatedAmount.totalAmount}`
      );
      return;
    }

    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.post(
        "http://localhost:4000/api/receipt/create",
        {
          appointmentId,
          doctorId: formData.doctorId || null,
          amountPaid: parseFloat(formData.amountPaid),
        },
        {
          headers: { Authorization: token },
        }
      );

      toast.success("Receipt generated successfully!");
      navigate(`/dash/operator/receipt/${data.receipt._id}`);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to generate receipt"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-4 sm:mx-8 my-4">
      <p className="font-IBM font-semibold text-lg my-5 text-sidebar-font">
        Generate Receipt
      </p>

      <form
        className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md"
        onSubmit={handleSubmit}
      >
        {/* Appointment Details */}
        {appointment && (
          <div className="my-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-sidebar-font mb-3">
              Appointment Details
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-600">Patient Name:</span>
                <p className="font-medium">{appointment.name}</p>
              </div>
              <div>
                <span className="text-gray-600">Phone:</span>
                <p className="font-medium">{appointment.phone}</p>
              </div>
              <div>
                <span className="text-gray-600">Age:</span>
                <p className="font-medium">{appointment.age}</p>
              </div>
              <div>
                <span className="text-gray-600">Problem Category:</span>
                <p className="font-medium">{appointment.problemCategory}</p>
              </div>
              {appointment.doctorId && (
                <div className="col-span-2">
                  <span className="text-gray-600">Assigned Doctor:</span>
                  <p className="font-medium">
                    {appointment.doctorId.name} -{" "}
                    {appointment.doctorId.specialty?.join(", ")}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="my-4">
          <label
            htmlFor="doctorId"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Select Doctor (Optional)
          </label>
          <select
            id="doctorId"
            name="doctorId"
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block w-full text-sm p-2.5"
            onChange={handleDoctorChange}
            value={formData.doctorId}
          >
            <option value="">General Consultation (₹200)</option>
            {doctors.map((doctor) => (
              <option key={doctor._id} value={doctor._id}>
                {doctor.name} - {doctor.specialty?.join(", ")} (₹
                {doctor.appointmentCharge || 200})
              </option>
            ))}
          </select>
        </div>

        <div className="my-4 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-sidebar-font mb-3">Bill Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Appointment Charge:</span>
              <span>₹{calculatedAmount.appointmentCharge}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax ({calculatedAmount.taxRate}%):</span>
              <span>₹{calculatedAmount.taxAmount}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total Amount:</span>
              <span>₹{calculatedAmount.totalAmount}</span>
            </div>
          </div>
        </div>

        <div className="my-4">
          <label
            htmlFor="amountPaid"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Amount Paid (Cash Only) *
          </label>
          <input
            type="number"
            id="amountPaid"
            name="amountPaid"
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block w-full text-sm p-2.5"
            placeholder="Enter amount paid"
            value={formData.amountPaid}
            onChange={(e) =>
              setFormData({ ...formData, amountPaid: e.target.value })
            }
            min={calculatedAmount.totalAmount}
            step="0.01"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Minimum: ₹{calculatedAmount.totalAmount}
          </p>
        </div>

        <div className="my-4 p-3 bg-blue-50 border border-blue-200 rounded">
          <p className="text-sm text-blue-800">
            <strong>Payment Method:</strong> Cash Only
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 bg-violet text-white my-4 rounded font-medium hover:bg-violet/90 disabled:opacity-50"
        >
          {isLoading ? (
            <div className="w-8 h-8 rounded-full animate-spin border-y-4 mx-auto border-solid border-white border-t-transparent shadow-md"></div>
          ) : (
            "Generate Receipt"
          )}
        </button>
      </form>
    </div>
  );
};

export default GenerateReceipt;
