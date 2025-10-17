import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import axios from "axios";

const EditManager = () => {
  const navigate = useNavigate();
  const { authData, isLoading: authLoading } = useSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (authData) {
      if (authData.type !== "manager") {
        toast.error("Only managers can access this page");
        navigate("/dash/");
        return;
      }

      setFormData({
        name: authData.name || "",
        email: authData.email || "",
        phone: authData.phone || "",
        gender: authData.gender || "male",
        dob: authData.dob || "",
        address: authData.address || "",
        qualification: authData.qualification || "",
        opdTimings: {
          startTime: authData.opdTimings?.startTime || "",
          endTime: authData.opdTimings?.endTime || "",
        },
        taxRate: authData.taxRate || 0,
      });
    }
  }, [authData, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleOpdTimingChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      opdTimings: {
        ...formData.opdTimings,
        [name]: value,
      },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.put(
        `http://localhost:4000/api/user/manager/${authData._id}`,
        formData,
        {
          headers: { Authorization: token },
        }
      );

      toast.success("Manager information updated successfully!");
      // Optionally refresh auth data
      window.location.reload();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update manager information"
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading || !formData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 rounded-full animate-spin border-y-8 border-solid border-green-500 border-t-transparent shadow-md"></div>
      </div>
    );
  }

  if (!authData || authData.type !== "manager") {
    return (
      <div className="mx-4 sm:mx-8 my-4">
        <p className="text-red-500">
          Access denied. Only managers can edit their profile.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-4 sm:mx-8 my-4">
      <div className="flex items-center gap-4 my-5">
        <button
          onClick={() => navigate("/dash/")}
          className="text-gray-600 hover:text-gray-800"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </button>
        <p className="font-IBM font-semibold text-lg text-sidebar-font">
          Edit My Profile
        </p>
      </div>

      <form
        className="grid sm:grid-cols-2 gap-x-8 px-6 font-IBM"
        onSubmit={handleSubmit}
      >
        <div className="my-2">
          <label
            htmlFor="name"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            className="rounded bg-input border outline-none capitalize border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Full Name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="my-2">
          <label
            htmlFor="email"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Email Address"
            onChange={handleChange}
            required
          />
        </div>

        <div className="my-2">
          <label
            htmlFor="phone"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Phone Number"
            onChange={handleChange}
            required
          />
        </div>

        <div className="my-2">
          <label
            htmlFor="gender"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            onChange={handleChange}
            required
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="my-2">
          <label
            htmlFor="dob"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Date of Birth
          </label>
          <input
            type="date"
            id="dob"
            name="dob"
            value={formData.dob}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            onChange={handleChange}
            required
          />
        </div>

        <div className="my-2">
          <label
            htmlFor="qualification"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Qualification
          </label>
          <input
            type="text"
            id="qualification"
            name="qualification"
            value={formData.qualification}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="e.g., MBA, BBA"
            onChange={handleChange}
            required
          />
        </div>

        <div className="my-2 sm:col-span-2">
          <label
            htmlFor="address"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Address
          </label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Full Address"
            onChange={handleChange}
            required
          />
        </div>

        <div className="my-2">
          <label
            htmlFor="startTime"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            OPD Start Time
          </label>
          <input
            type="time"
            id="startTime"
            name="startTime"
            value={formData.opdTimings.startTime}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            onChange={handleOpdTimingChange}
            required
          />
        </div>

        <div className="my-2">
          <label
            htmlFor="endTime"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            OPD End Time
          </label>
          <input
            type="time"
            id="endTime"
            name="endTime"
            value={formData.opdTimings.endTime}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            onChange={handleOpdTimingChange}
            required
          />
        </div>

        <div className="my-2 sm:col-span-2">
          <label
            htmlFor="taxRate"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Tax Rate (%)
          </label>
          <input
            type="number"
            id="taxRate"
            name="taxRate"
            value={formData.taxRate}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="e.g., 18"
            onChange={handleChange}
            min="0"
            max="100"
            step="0.01"
            required
          />
        </div>

        <div className="sm:col-span-2 flex gap-4 justify-end my-4">
          <button
            type="button"
            onClick={() => navigate("/dash/")}
            className="px-6 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-violet text-white rounded hover:bg-violet/90"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="w-6 h-6 rounded-full animate-spin border-y-2 mx-auto border-solid border-white border-t-transparent"></div>
            ) : (
              "Update Profile"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditManager;
