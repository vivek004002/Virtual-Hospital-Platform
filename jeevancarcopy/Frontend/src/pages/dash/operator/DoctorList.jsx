import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllDoctors } from "../../../redux/action/auth";
import { useNavigate } from "react-router-dom";

const DoctorList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSpecialty, setFilterSpecialty] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { doctors, doctorsLoading, isError } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    dispatch(getAllDoctors()).catch((error) => {
      console.error("Error fetching doctors:", error);
    });
  }, [dispatch]);

  useEffect(() => {
    if (isError) {
      console.error("Doctor fetch error:", isError);
    }
  }, [isError]);

  const filteredDoctors = Array.isArray(doctors)
    ? doctors.filter((doctor) => {
        const matchesSearch = doctor.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const matchesSpecialty = filterSpecialty
          ? doctor.specialty?.includes(filterSpecialty)
          : true;
        return matchesSearch && matchesSpecialty;
      })
    : [];

  return (
    <div className="mx-4 sm:mx-8 my-4">
      <div className="flex justify-between items-center my-5">
        <p className="font-IBM font-semibold text-lg text-sidebar-font">
          Doctors List
        </p>
        <button
          onClick={() => navigate("/dash/operator/staff/register")}
          className="px-4 py-2 bg-violet text-white rounded hover:bg-violet/90"
        >
          + Add Doctor
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet p-2.5"
        />
        <select
          value={filterSpecialty}
          onChange={(e) => setFilterSpecialty(e.target.value)}
          className="rounded bg-input border outline-none border-gray-300 text-gray-900 focus:ring-violet focus:border-violet p-2.5"
        >
          <option value="">All Specialties</option>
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

      {doctorsLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 rounded-full animate-spin border-y-8 border-solid border-green-500 border-t-transparent shadow-md"></div>
        </div>
      ) : filteredDoctors && filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor._id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg text-sidebar-font capitalize">
                    {doctor.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {doctor.qualification}
                  </p>
                </div>
                <button
                  onClick={() =>
                    navigate(`/dash/operator/doctor/edit/${doctor._id}`)
                  }
                  className="text-violet hover:text-violet/80"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-gray-600">{doctor.email}</span>
                </div>

                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span className="text-gray-600">{doctor.phone}</span>
                </div>

                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <span className="text-gray-600 font-semibold">
                    ₹{doctor.appointmentCharge || 200} per consultation
                  </span>
                </div>

                {doctor.specialty && doctor.specialty.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      Specialties:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {doctor.specialty.map((spec, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-violet/10 text-violet text-xs rounded"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {!doctorsLoading && (!doctors || doctors.length === 0) && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-2">No doctors registered yet</p>
          <button
            onClick={() => navigate("/dash/operator/staff/register")}
            className="px-4 py-2 bg-violet text-white rounded hover:bg-violet/90"
          >
            Register First Doctor
          </button>
        </div>
      )}

      {!doctorsLoading &&
        doctors &&
        doctors.length > 0 &&
        filteredDoctors?.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">
              No doctors match your search criteria
            </p>
          </div>
        )}
    </div>
  );
};

export default DoctorList;
