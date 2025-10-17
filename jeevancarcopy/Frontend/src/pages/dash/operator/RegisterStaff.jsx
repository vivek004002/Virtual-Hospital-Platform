import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerStaff } from "../../../redux/action/auth";
import toast from "react-hot-toast";
import {
  clearRegisterStaffError,
  clearRegisterStaffMsg,
} from "../../../redux/slice/auth";

const RegisterStaff = () => {
  const [formData, setFormData] = useState({
    type: "doctor",
    specialty: [],
  });
  const dispatch = useDispatch();

  const { isLoading, registerMessage, registerError } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (registerError) {
      toast.error(registerError);
      dispatch(clearRegisterStaffError());
    }
  }, [registerError, dispatch]);

  useEffect(() => {
    if (registerMessage) {
      toast.success(registerMessage);
      dispatch(clearRegisterStaffMsg());
    }
  }, [registerMessage, dispatch]);

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData({ ...formData, [name]: value });
  };

  const handleSpecialtyChange = (e) => {
    const options = e.target.options;
    const selectedSpecialties = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selectedSpecialties.push(options[i].value);
      }
    }
    setFormData({ ...formData, specialty: selectedSpecialties });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLoading) {
      dispatch(registerStaff(formData)).then((res) => {
        if (res.type === "registerStaff/fulfilled") {
          e.target.reset();
          setFormData({ type: "doctor", specialty: [] });
        }
      });
    }
  };

  return (
    <div className="mx-4 sm:mx-8 my-4">
      <p className="font-IBM font-semibold text-lg my-5 text-sidebar-font">
        Register Doctor
      </p>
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
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Phone Number"
            onKeyDown={(event) => {
              if (!/[0-9\+\-]/.test(event.key) && event.key !== "Backspace") {
                event.preventDefault();
              }
            }}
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
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            onChange={handleChange}
            required
          >
            <option value="" disabled selected>
              Select Gender
            </option>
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
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            onChange={handleChange}
            required
          />
        </div>
        <div className="my-2">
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
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Full Address"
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
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="e.g., MBBS, MD, MBA"
            onChange={handleChange}
            required
          />
        </div>
        <div className="my-2">
          <label
            htmlFor="appointmentCharge"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Appointment Charge (₹)
          </label>
          <input
            type="number"
            id="appointmentCharge"
            name="appointmentCharge"
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="e.g., 500"
            onChange={handleChange}
            min="0"
            required
          />
        </div>
        <div className="my-2 sm:col-span-2">
          <label
            htmlFor="password"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Password"
            onChange={handleChange}
            minLength={6}
            required
          />
        </div>
        <div className="my-2 sm:col-span-2">
          <label
            htmlFor="specialty"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Medical Specialties (Hold Ctrl/Cmd to select multiple)
          </label>
          <select
            id="specialty"
            name="specialty"
            multiple
            size="8"
            onChange={handleSpecialtyChange}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block w-full text-sm p-2.5"
            required
          >
            <option value="Neurologist">Neurologist</option>
            <option value="Gynecologist">Gynecologist</option>
            <option value="Pediatrician">Pediatrician</option>
            <option value="Cardiologist">Cardiologist</option>
            <option value="Endocrinologist">Endocrinologist</option>
            <option value="Physicians">Physicians</option>
            <option value="Dermatologist">Dermatologist</option>
            <option value="Psychiatrist">Psychiatrist</option>
            <option value="Oncologist">Oncologist</option>
            <option value="Radiologist">Radiologist</option>
            <option value="Otolaryngologist">Otolaryngologist</option>
            <option value="Ophthalmologist">Ophthalmologist</option>
            <option value="Gastroenterologist">Gastroenterologist</option>
            <option value="Internists">Internists</option>
            <option value="Nephrologist">Nephrologist</option>
            <option value="Pulmonologist">Pulmonologist</option>
            <option value="Allergist">Allergist</option>
            <option value="Dentist">Dentist</option>
            <option value="Emergency Medicine">Emergency Medicine</option>
            <option value="Anesthesiologist">Anesthesiologist</option>
            <option value="Geriatrician">Geriatrician</option>
            <option value="Infectious Disease Specialist">
              Infectious Disease Specialist
            </option>
            <option value="Orthopedics">Orthopedics</option>
            <option value="Podiatrist">Podiatrist</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Selected:{" "}
            {formData.specialty.length > 0
              ? formData.specialty.join(", ")
              : "None"}
          </p>
        </div>

        <button
          type="submit"
          className="w-full sm:col-span-2 lg:w-1/5 mx-auto py-2 bg-violet text-white my-4 rounded"
        >
          {!isLoading ? (
            "Register Doctor"
          ) : (
            <div className="w-8 h-8 rounded-full animate-spin border-y-4 mx-auto border-solid border-white border-t-transparent shadow-md"></div>
          )}
        </button>
      </form>
    </div>
  );
};

export default RegisterStaff;
