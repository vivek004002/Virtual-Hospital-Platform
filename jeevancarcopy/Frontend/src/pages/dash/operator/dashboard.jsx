import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getPatientAppointment,
  getDashboardStats,
} from "../../../redux/action/patient";
import { useNavigate } from "react-router-dom";
import { activeVideoCall } from "../../../redux/slice/activeCall";
import schedule from "../../../assets/schedule.png";
import earnings from "../../../assets/earnings.png";
import opd from "../../../assets/opd.png";
import doctor from "../../../assets/doctor.png";

// Helper function to format time from 24-hour to 12-hour format
const formatTime = (time) => {
  if (!time) return "";
  const [hours, minutes] = time.split(":");
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

const Dashboard = () => {
  const dispatch = useDispatch();

  const { isLoading, appointedPatient } = useSelector(
    (state) => state.appointedPatient
  );
  const { isLoading: authLoading, authData } = useSelector(
    (state) => state.auth
  );
  const { stats } = useSelector((state) => state.dashboardStats);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getPatientAppointment());
    dispatch(getDashboardStats());
  }, []);

  return authLoading ? (
    <div class="flex flex-row gap-4 h-[80vh] justify-center items-center">
      <div className="w-12 h-12 rounded-full animate-spin border-y-8 border-solid border-green-500 border-t-transparent shadow-md"></div>
    </div>
  ) : (
    <div className="w-full h-full overflow-auto overflow-x-hidden">
      {/* <Navbar /> */}
      <div className="mx-4 sm:mx-8 my-4">
        <p className="font-IBM font-bold text-lg my-5 text-sidebar-font">
          Dashboard
        </p>
        <div className="flex items-center justify-start flex-wrap gap-4">
          <DashCount
            title={"Today Appointment"}
            count={stats?.todayAppointments || appointedPatient?.length || 0}
            img={schedule}
          />
          {authData?.type != "doctor" && (
            <>
              <DashCount
                title={"Monthly Earning"}
                count={" ₹ " + (stats?.monthlyEarnings || 0)}
                img={earnings}
              />
              <DashCount
                title={"Registered Doctors"}
                count={stats?.doctorCount || 0}
                img={doctor}
              />
              <DashCount
                title={
                  authData?.type === "manager"
                    ? "My OPD Timings"
                    : "General OPD"
                }
                count={
                  stats?.opdTimings?.startTime && stats?.opdTimings?.endTime
                    ? `${formatTime(stats.opdTimings.startTime)} - ${formatTime(
                        stats.opdTimings.endTime
                      )}`
                    : "Not Set"
                }
                img={opd}
              />
            </>
          )}
        </div>

        {isLoading ? (
          <div class="flex flex-row gap-4 h-[80vh] justify-center items-center">
            <div className="w-12 h-12 rounded-full animate-spin border-y-8 border-solid border-green-500 border-t-transparent shadow-md"></div>
          </div>
        ) : (
          <div className="  px-4 rounded-md my-8 py-3">
            <p className="font-IBM font-medium my-4 text-base text-sidebar-font">
              Today Appointment
            </p>
            <div class="flex my-4 flex-col  ">
              <div class="overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div class="inline-block min-w-full py-2 sm:px-6 lg:px-8">
                  <div class="overflow-hidden">
                    <table class=" border min-w-full text-left text-sm font-light text-surface">
                      <thead class="border-b border-neutral-200 font-medium text-sidebar-font">
                        <tr>
                          <th scope="col" class="px-6 py-4 ">
                            Sl No.
                          </th>
                          <th scope="col" class="px-6 py-4  text-center">
                            Patient Name
                          </th>
                          <th scope="col" class="px-6 py-4 text-center">
                            Age
                          </th>
                          <th scope="col" class="px-6 py-4 text-center">
                            Assigned Doctor
                          </th>
                          <th scope="col" class="px-6 py-4 text-center">
                            Medical Category
                          </th>
                          <th scope="col" class="px-6 py-4 text-center">
                            Problem Duration
                          </th>
                          <th scope="col" class="px-6 py-4 text-center">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointedPatient != null &&
                          appointedPatient?.map((x, index) => (
                            <tr
                              key={index}
                              class="border-b border-neutral-200 transition duration-300 ease-in-out hover:bg-neutral-100 "
                            >
                              <td class="whitespace-nowrap px-6 py-4 ">
                                {index + 1}
                              </td>
                              <td class="whitespace-nowrap px-6 py-4 text-center">
                                {x?.name}
                              </td>
                              <td class="whitespace-nowrap px-6 py-4 text-center">
                                {x?.age}
                              </td>
                              <td class="whitespace-nowrap px-6 py-4 text-center">
                                {x?.doctorId ? (
                                  <span className="text-violet font-medium">
                                    {x.doctorId.name}
                                  </span>
                                ) : (
                                  <span className="text-gray-400">General</span>
                                )}
                              </td>
                              <td class="whitespace-nowrap px-6 py-4 text-center">
                                {x?.problemCategory}
                              </td>
                              <td class="whitespace-nowrap px-6 py-4 text-center uppercase">
                                {x?.problemDuration}
                              </td>
                              <td class="whitespace-nowrap px-6 py-4">
                                <div className="flex justify-center gap-2">
                                  <button
                                    onClick={() => {
                                      dispatch(activeVideoCall(x));
                                      navigate(`/dash/room/${x.code}`);
                                    }}
                                    className="px-3 py-1.5 bg-indigo-600/75 font-medium rounded text-white text-sm"
                                  >
                                    {x?.videoCall}
                                  </button>
                                  {!x?.receiptId && (
                                    <button
                                      onClick={() =>
                                        navigate(
                                          `/dash/operator/receipt/generate/${x._id}`
                                        )
                                      }
                                      className="px-3 py-1.5 bg-green-600 font-medium rounded text-blue-500 text-sm hover:bg-green-700"
                                      title="Generate Receipt"
                                    >
                                      Receipt
                                    </button>
                                  )}
                                  {x?.receiptId && (
                                    <button
                                      onClick={() =>
                                        navigate(
                                          `/dash/operator/receipt/${x.receiptId}`
                                        )
                                      }
                                      className="px-3 py-1.5 bg-violet font-medium rounded text-white text-sm hover:bg-violet/90"
                                      title="View Receipt"
                                    >
                                      View
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

export const DashCount = ({ title, count, img }) => {
  return (
    <div className="border  rounded-md shadow border-indigo-500/25 flex flex-wrap max-w-80 min-w-64 h-fit px-4 py-3 ">
      <div className="block w-[3/5]">
        <p className="text-gray-600 text-base my-2 whitespace-nowrap">
          {title}
        </p>
        <p className="font-semibold py-1.5 text-sidebar-font text-xl">
          {count}
        </p>
        {/* <p className="my-2 text-sidebar-font text-sm">
                  <span className="bg-green-400/70 px-1.5 py-0.5 rounded-md  text-green-700">
                  +10
                  </span>{" "}
                  Since last week
                </p> */}
      </div>
      <img src={img} alt="" className="h-[75px] my-auto mx-auto p-2" />{" "}
    </div>
  );
};
