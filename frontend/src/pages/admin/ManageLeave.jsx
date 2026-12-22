
import { useEffect, useState } from "react";
import adminService from "../../services/adminService";
// import "./ManageLeave.css";

function ManageLeave() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Leave Requests
  useEffect(() => {
    let ignore = false;

    const loadLeaves = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await adminService.getLeaves();

        if (!ignore) {
          const data = response.data;
          setLeaves(Array.isArray(data) ? data : data.leaves || []);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
            "Failed to load leave requests"
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadLeaves();

    return () => {
      ignore = true;
    };
  }, []);

  // Update Leave Status
  const updateStatus = async (id, status) => {
    try {
      await adminService.updateLeaveStatus(id, status);

      setLeaves((prev) =>
        prev.map((leave) =>
          leave._id === id
            ? { ...leave, status }
            : leave
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update leave status"
      );
    }
  };

  if (loading) {
    return <p className="leave-loading">Loading leave requests...</p>;
  }

  return (
    <div className="manage-leave-page">

      <div className="leave-header">
        <h2>Manage Leave Requests</h2>
        <p>View and manage student leave applications.</p>
      </div>

      {error && (
        <div className="leave-error">
          {error}
        </div>
      )}

      <div className="leave-table-card">

        {leaves.length === 0 ? (
          <div className="leave-empty">
            <h3>No Leave Requests Found</h3>
            <p>There are no leave applications currently.</p>
          </div>
        ) : (

          <div className="leave-table-wrapper">
            <table className="leave-table">

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Reason</th>
                  <th>From Date</th>
                  <th>To Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {leaves.map((leave) => (

                  <tr key={leave._id}>

                    <td>
                        {leave.student?.user?.name || "N/A"}        
                                    </td>

                    <td>{leave.reason || "N/A"}</td>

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

                    <td>
                      <span className={`leave-status ${String(
                        leave.status || "Pending"
                      ).toLowerCase().replace(/\s+/g, "-")}`}>
                        {leave.status || "Pending"}
                      </span>
                    </td>

                    <td>
                      <select
                        value={leave.status || "Pending"}
                        onChange={(e) =>
                          updateStatus(
                            leave._id,
                            e.target.value
                          )
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>

                  </tr>

                ))}
              </tbody>

            </table>
          </div>

        )}

      </div>
    </div>
  );
}

export default ManageLeave;
