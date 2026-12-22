import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const { data } = await api.get("/attendance/my");

        setAttendance(
          Array.isArray(data)
            ? data
            : data.attendance || []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load attendance"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  if (loading) {
    return <Loader message="Loading attendance..." />;
  }

  const present = attendance.filter(
    (item) => item.status?.toLowerCase() === "present"
  ).length;

  const absent = attendance.filter(
    (item) => item.status?.toLowerCase() === "absent"
  ).length;

  const percentage =
    attendance.length > 0
      ? ((present / attendance.length) * 100).toFixed(1)
      : 0;

  return (
    <div className="page-container">
      <h2>My Attendance</h2>

      {error && <p className="error-message">{error}</p>}

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Records</h3>
          <h2>{attendance.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Present</h3>
          <h2>{present}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Absent</h3>
          <h2>{absent}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Attendance</h3>
          <h2>{percentage}%</h2>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Date</th>
              <th>Status</th>
              <th>Remarks</th>
            </tr>
          </thead>

          <tbody>
            {attendance.length > 0 ? (
              attendance.map((item, index) => (
                <tr key={item._id || index}>
                  <td>{index + 1}</td>

                  <td>
                    {item.date
                      ? new Date(item.date).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td>{item.status || "N/A"}</td>

                  <td>{item.remarks || "N/A"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">
                  No attendance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;