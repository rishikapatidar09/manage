
import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function ManageAttendance() {
  const todayDate = useMemo(() => {
    const today = new Date();

    return new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    )
      .toISOString()
      .slice(0, 10);
  }, []);

  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [records, setRecords] = useState([]);
  const [date, setDate] = useState(todayDate);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Load students and attendance
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentRes, attendanceRes] = await Promise.all([
          api.get("/admin/students"),
          api.get("/admin/attendance"),
        ]);

        const studentData = Array.isArray(studentRes.data)
          ? studentRes.data
          : studentRes.data.students || [];

        const attendanceData = Array.isArray(attendanceRes.data)
          ? attendanceRes.data
          : attendanceRes.data.attendance || [];

        setStudents(studentData);
        setRecords(attendanceData);

        const initialAttendance = {};

        attendanceData.forEach((item) => {
          const recordDate = new Date(item.date);
          const formattedDate = new Date(
            recordDate.getTime() -
              recordDate.getTimezoneOffset() * 60000
          )
            .toISOString()
            .slice(0, 10);

          if (formattedDate === todayDate) {
            const studentId =
              item.student?._id ||
              item.student ||
              item.studentId;

            if (studentId) {
              initialAttendance[studentId] =
                item.status === "Present";
            }
          }
        });

        setAttendance(initialAttendance);
      } catch (err) {
        setMessage(
          err.response?.data?.message ||
            "Failed to load attendance"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [todayDate]);

  // Change date and load saved attendance
  const handleDateChange = (selectedDate) => {
    if (selectedDate > todayDate) {
      setMessage("Future date is not allowed!");
      return;
    }

    setDate(selectedDate);
    setMessage("");

    const updatedAttendance = {};

    records.forEach((item) => {
      const recordDate = new Date(item.date);
      const formattedDate = new Date(
        recordDate.getTime() -
          recordDate.getTimezoneOffset() * 60000
      )
        .toISOString()
        .slice(0, 10);

      if (formattedDate === selectedDate) {
        const studentId =
          item.student?._id ||
          item.student ||
          item.studentId;

        if (studentId) {
          updatedAttendance[studentId] =
            item.status === "Present";
        }
      }
    });

    setAttendance(updatedAttendance);
  };

  // Checkbox change
  const handleAttendanceChange = (studentId) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  };

  // Save all attendance
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (date > todayDate) {
      setMessage("Future date is not allowed!");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      await Promise.all(
        students.map((student) =>
          api.post("/admin/attendance", {
            studentId: student._id,
            date,
            status: attendance[student._id]
              ? "Present"
              : "Absent",
            remarks: "",
          })
        )
      );

      const { data } = await api.get("/admin/attendance");

      const updatedRecords = Array.isArray(data)
        ? data
        : data.attendance || [];

      setRecords(updatedRecords);

      setMessage("Attendance saved successfully!");
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Failed to save attendance"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader message="Loading attendance..." />;
  }

  return (
    <div className="page-container attendance-page">
      <h2>Manage Attendance</h2>

      <p className="attendance-subtitle">
        Mark attendance by ticking the checkbox.
      </p>

      {message && (
        <p className="attendance-message">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div className="table-wrapper attendance-table-wrapper">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th className="attendance-check-heading">
                  Present / Absent
                </th>
              </tr>
            </thead>

            <tbody>
              {students.map((student, index) => (
                <tr key={student._id}>
                  <td>
                    <span className="attendance-student-number">
                      {index + 1}.
                    </span>

                    {student.user?.name ||
                      student.name ||
                      "N/A"}
                  </td>

                  <td className="attendance-checkbox-cell">
                    <label className="attendance-checkbox">
                      <input
                        type="checkbox"
                        checked={
                          attendance[student._id] || false
                        }
                        onChange={() =>
                          handleAttendanceChange(student._id)
                        }
                      />
                    </label>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="2">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Attendance Date */}
        <div className="attendance-date-section">
          <label>Select Attendance Date</label>

          <input
            type="date"
            value={date}
            max={todayDate}
            onChange={(e) =>
              handleDateChange(e.target.value)
            }
            required
          />

          <p>
            Attendance Date:{" "}
            {new Date(
              date + "T00:00:00"
            ).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="attendance-save-btn"
          disabled={saving || students.length === 0}
        >
          {saving
            ? "Saving Attendance..."
            : "Save Attendance"}
        </button>
      </form>
    </div>
  );
}

export default ManageAttendance;
