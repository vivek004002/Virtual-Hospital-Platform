import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { getAllDoctors, updateDoctor } from "../../../redux/action/auth";
import toast from "react-hot-toast";

const EditDoctor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { doctors, doctorsLoading } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState(null);
  const [selectedSpecialties, setSelectedSpecialties] = useState([]);

  useEffect(() => {
    if (!doctors || doctors.length === 0) {
      dispatch(getAllDoctors());
    }
  }, [dispatch, doctors]);

  useEffect(() => {
    if (doctors && doctors.length > 0) {
      const doctor = doctors.find((d) => d._id === id);
      if (doctor) {
        setFormData({
          name: doctor.name,
          email: doctor.email,
          phone: doctor.phone,
          gender: doctor.gender,
          dob: doctor.dob,
          address: doctor.address,
          qualification: doctor.qualification,
          appointmentCharge: doctor.appointmentCharge || 200,
        });
        setSelectedSpecialties(doctor.specialty || []);
      }
    }
  }, [doctors, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSpecialtyChange = (e) => {
    const options = e.target.options;
    const selected = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(options[i].value);
      }
    }
    setSelectedSpecialties(selected);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updateData = {
      ...formData,
      specialty: selectedSpecialties,
    };

    dispatch(updateDoctor({ id, data: updateData }))
      .then((res) => {
        if (res.type === "updateDoctor/fulfilled") {
          toast.success("Doctor information updated successfully!");
          navigate("/dash/operator/doctors");
        }
      })
      .catch(() => {
        toast.error("Failed to update doctor information");
      });
  };

  if (!formData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 rounded-full animate-spin border-y-8 border-solid border-green-500 border-t-transparent shadow-md"></div>
      </div>
    );
  }

  return (
    <div className="mx-4 sm:mx-8 my-4">
      <div className="flex items-center gap-4 my-5">
        <button
          onClick={() => navigate("/dash/operator/doctors")}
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
          Edit Doctor Information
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
            placeholder="e.g., MBBS, MD"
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
            value={formData.appointmentCharge}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="e.g., 500"
            onChange={handleChange}
            min="0"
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
            value={selectedSpecialties}
            onChange={handleSpecialtyChange}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block w-full text-sm p-2.5"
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
            {selectedSpecialties.length > 0
              ? selectedSpecialties.join(", ")
              : "None"}
          </p>
        </div>

        <div className="sm:col-span-2 flex gap-4 justify-end my-4">
          <button
            type="button"
            onClick={() => navigate("/dash/operator/doctors")}
            className="px-6 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-violet text-white rounded hover:bg-violet/90"
            disabled={doctorsLoading}
          >
            {doctorsLoading ? (
              <div className="w-6 h-6 rounded-full animate-spin border-y-2 mx-auto border-solid border-white border-t-transparent"></div>
            ) : (
              "Update Doctor"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditDoctor;
