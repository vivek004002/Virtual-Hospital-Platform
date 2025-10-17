import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import {
  newPatientAppointment,
  searchPatient,
} from "../../../redux/action/patient";
import {
  clearAppointedPatient,
  clearAppointedPatientError,
  clearAppointedPatientMsg,
} from "../../../redux/slice/appointedPatient";

const CreateAppointment = () => {
  const [formData, setFormData] = useState();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const dispatch = useDispatch();
  const location = useLocation();

  const { isLoading, isMessage, isError } = useSelector(
    (state) => state.appointedPatient
  );

  useEffect(() => {
    dispatch(clearAppointedPatient());
    fetchDoctors();

    // Auto-populate if coming from registration
    if (location.state?.patientData) {
      const patient = location.state.patientData;
      setFormData({
        name: patient.name || "",
        phone: patient.phone || "",
        age: patient.age || "",
      });
      setSearchQuery(patient.name || "");
    }
  }, [location.state]);

  const fetchDoctors = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:4000/api/user/doctors", {
        headers: { Authorization: token },
      });
      const data = await response.json();
      if (data.success) {
        setDoctors(data.doctors || []);
      }
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  // Filter doctors based on problem category
  useEffect(() => {
    if (formData?.problemCategory && doctors.length > 0) {
      const category = formData.problemCategory.toLowerCase();
      const filtered = doctors.filter((doctor) =>
        doctor.specialty?.some(
          (spec) =>
            spec.toLowerCase().includes(category) ||
            category.includes(spec.toLowerCase())
        )
      );
      setFilteredDoctors(filtered);
    } else {
      setFilteredDoctors(doctors);
    }
  }, [formData?.problemCategory, doctors]);

  useEffect(() => {
    if (isError) {
      toast.error(isError);
      dispatch(clearAppointedPatientError());
    } else if (isMessage) {
      toast.success(isMessage);
      dispatch(clearAppointedPatientMsg());
    }
  }, [isError, isMessage]);

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData({ ...formData, [name]: value });
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setFormData({ ...formData, name: value });

    if (value.length >= 2) {
      setIsSearching(true);
      dispatch(searchPatient({ name: value }))
        .then((res) => {
          if (res.payload?.patientRegistered) {
            setSearchResults(res.payload.patientRegistered);
            setShowSuggestions(true);
          }
          setIsSearching(false);
        })
        .catch(() => {
          setIsSearching(false);
        });
    } else {
      setSearchResults([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectPatient = (patient) => {
    setFormData({
      name: patient.name,
      phone: patient.phone,
      age: patient.age,
    });
    setSearchQuery(patient.name);
    setShowSuggestions(false);
    setSearchResults([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    !isLoading &&
      dispatch(newPatientAppointment(formData)).then((res) => {
        if (
          res.type === "newPatientAppointment/fulfilled" &&
          res.payload?.patient?._id
        ) {
          const appointmentId = res.payload.patient._id;
          // Ask user if they want to generate receipt
          const generateReceipt = window.confirm(
            "Appointment created successfully! Would you like to generate a receipt now?"
          );
          if (generateReceipt) {
            navigate(`/dash/operator/receipt/generate/${appointmentId}`);
          } else {
            setFormData();
            e.target.reset();
          }
        } else {
          setFormData();
          e.target.reset();
        }
      });
  };
  return (
    <div className="mx-4 sm:mx-8 my-4">
      <p className="font-IBM font-semibold text-lg my-5 text-sidebar-font">
        Patient Appointment
      </p>
      <form
        className="grid sm:grid-cols-2 gap-x-8 px-6 font-IBM"
        onSubmit={handleSubmit}
      >
        <div className="my-2 relative">
          <label
            htmlFor="name"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={searchQuery || formData?.name || ""}
            onChange={handleSearchChange}
            autoComplete="off"
            className="rounded bg-input border outline-none capitalize border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Search or Enter Patient Name"
            required
          />
          {isSearching && (
            <div className="absolute right-3 top-11 text-gray-400">
              <div className="w-4 h-4 border-2 border-gray-300 border-t-violet rounded-full animate-spin"></div>
            </div>
          )}
          {showSuggestions && searchResults.length > 0 && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {searchResults.map((patient, index) => (
                <div
                  key={index}
                  onClick={() => handleSelectPatient(patient)}
                  className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b last:border-b-0"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-sidebar-font capitalize">
                        {patient.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        Phone: {patient.phone} | Age: {patient.age}
                      </p>
                    </div>
                    <svg
                      className="w-5 h-5 text-violet"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          )}
          {showSuggestions &&
            searchResults.length === 0 &&
            searchQuery.length >= 2 &&
            !isSearching && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-4">
                <p className="text-gray-500 text-sm">
                  No registered patient found. Please register the patient
                  first.
                </p>
              </div>
            )}
        </div>
        <div className="my-2">
          <label
            htmlFor="phone"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            value={formData?.phone || ""}
            name="phone"
            onChange={handleChange}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Phone Number"
            onKeyDown={(event) => {
              if (!/[0-9\+\-]/.test(event.key) && event.key !== "Backspace") {
                event.preventDefault();
              }
            }}
            required
          />
        </div>

        <div className="my-2">
          <label
            htmlFor="age"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Age
          </label>
          <input
            type="number"
            id="age"
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Age"
            value={formData?.age || ""}
            name="age"
            onChange={handleChange}
            onKeyDown={(event) => {
              if (/[+\-\"e"]/.test(event.key) && event.key !== "Backspace") {
                event.preventDefault();
              }
            }}
            required
          />
        </div>

        <div className="my-2">
          <label
            htmlFor="specialty"
            class="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Choose a Medical Category:
          </label>
          <select
            id="specialty"
            name="problemCategory"
            onChange={handleChange}
            value={formData?.problemCategory}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 ring-violet focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            required
          >
            <option value="" disabled selected>
              Select Medical Category
            </option>{" "}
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
        </div>

        <div className="my-2">
          <label
            htmlFor="doctorId"
            className="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Assign Doctor (Optional)
          </label>
          <select
            id="doctorId"
            name="doctorId"
            onChange={handleChange}
            value={formData?.doctorId || ""}
            className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
          >
            <option value="">No specific doctor (General)</option>
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name} - {doctor.specialty?.join(", ")} (₹
                  {doctor.appointmentCharge || 200})
                </option>
              ))
            ) : formData?.problemCategory ? (
              <option value="" disabled>
                No doctors available for this category
              </option>
            ) : (
              doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name} - {doctor.specialty?.join(", ")} (₹
                  {doctor.appointmentCharge || 200})
                </option>
              ))
            )}
          </select>
          {formData?.problemCategory && filteredDoctors.length > 0 && (
            <p className="text-xs text-green-600 mt-1">
              {filteredDoctors.length} doctor(s) available for{" "}
              {formData.problemCategory}
            </p>
          )}
          {formData?.problemCategory && filteredDoctors.length === 0 && (
            <p className="text-xs text-orange-600 mt-1">
              No specialists found for {formData.problemCategory}. Showing all
              doctors.
            </p>
          )}
        </div>

        <div className="my-2">
          <label
            htmlFor="specialty"
            class="block mb-2 text-sm font-medium text-sidebar-font"
          >
            Duration
          </label>
          <input
            type="text"
            id="name"
            value={formData?.problemDuration}
            onChange={handleChange}
            className="rounded bg-input border outline-none uppercase placeholder:capitalize border-gray-300 text-gray-900 focus:ring-violet focus:border-violet block flex-1 min-w-0 w-full text-sm p-2.5"
            placeholder="Enter Your Duration 1D/2M/3W/1Y"
            name="problemDuration"
            onKeyDown={(event) => {
              if (!/^[0-9dwym]$/.test(event.key) && event.key !== "Backspace") {
                event.preventDefault();
              }
            }}
            required
          />
        </div>
        <button
          type="submit"
          className="w-full sm:col-span-2 lg:w-1/5 mx-auto py-2 bg-violet text-white my-4 cursor-pointer rounded"
        >
          {!isLoading ? (
            "Create Appointment"
          ) : (
            <div className="w-8 h-8 rounded-full animate-spin border-y-4 mx-auto border-solid border-white border-t-transparent shadow-md"></div>
          )}
        </button>
      </form>
    </div>
  );
};

export default CreateAppointment;
