import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function LeaveRequest() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    fromDate: "",
    toDate: "",
    reason: "",
  });

  const fetchLeaves = async () => {
    try {
      const { data } = await api.get("/leaves/my");

      setLeaves(Array.isArray(data) ? data : data.leaves || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load leave requests"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setMessage("");

      await api.post("/leaves", form);

      setMessage("Leave request submitted successfully!");

      setForm({
        fromDate: "",
        toDate: "",
        reason: "",
      });

      await fetchLeaves();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to submit leave request"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader message="Loading leave requests..." />;

  return (
    <div className="page-container">
      <h2>Leave Request</h2>

      {message && <p>{message}</p>}

      <form className="profile-form" onSubmit={handleSubmit}>
        <label>From Date</label>
        <input
          type="date"
          name="fromDate"
          value={form.fromDate}
          onChange={handleChange}
          required
        />

        <label>To Date</label>
        <input
          type="date"
          name="toDate"
          value={form.toDate}
          onChange={handleChange}
          min={form.fromDate || undefined}
          required
        />

        <label>Reason</label>
        <textarea
          name="reason"
          value={form.reason}
          onChange={handleChange}
          rows="4"
          required
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Apply for Leave"}
        </button>
      </form>

      <h3>My Leave History</h3>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {leaves.length > 0 ? (
              leaves.map((leave, index) => (
                <tr key={leave._id || index}>
                  <td>
                    {leave.fromDate
                      ? new Date(leave.fromDate).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>
                    {leave.toDate
                      ? new Date(leave.toDate).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>{leave.reason}</td>
                  <td>{leave.status || "Pending"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No leave requests found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeaveRequest;