
import { useEffect, useState } from "react";
import api, { getError } from "../../services/api";
import Loader from "../../components/Loader";

function StudentApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch Applications
  useEffect(() => {
    let ignore = false;

    const fetchApplications = async () => {
      try {
        const { data } = await api.get("/admin/applications");

        const applicationData =
          data.applications ||
          data.data?.applications ||
          data.data ||
          data;

        if (!ignore) {
          setApplications(
            Array.isArray(applicationData) ? applicationData : []
          );
        }
      } catch (err) {
        if (!ignore) {
          setError(getError(err));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchApplications();

    return () => {
      ignore = true;
    };
  }, []);

  // Approve / Reject Application
  const updateStatus = async (id, newStatus) => {
    const action =
      newStatus === "active" ? "approve" : "reject";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this application?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(id);
      setError("");

      await api.put(
        `/admin/applications/${id}/status`,
        { status: newStatus }
      );

      // Remove updated application from pending list
      setApplications((previous) =>
        previous.filter((application) => application._id !== id)
      );

      alert(
        newStatus === "active"
          ? "Application approved successfully!"
          : "Application rejected successfully!"
      );
    } catch (err) {
      setError(getError(err));
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <Loader message="Loading applications..." />;
  }

  return (
    <div className="applications-page">

      {/* Page Header */}
      <div className="applications-header">
        <div>
          <span className="applications-eyebrow">
            ADMINISTRATION
          </span>

          <h1>Student Applications</h1>

          <p>
            Review and manage new hostel admission applications.
          </p>
        </div>

        <div className="applications-count">
          <span>📋</span>
          <div>
            <strong>{applications.length}</strong>
            <small>Pending Applications</small>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="applications-error">
          ⚠️ {error}
        </div>
      )}

      {/* Applications Table */}
      <div className="applications-card">

        <div className="applications-card-header">
          <div>
            <h2>Admission Requests</h2>
            <p>Review student details before taking action.</p>
          </div>
        </div>

        <div className="applications-table-wrapper">
          <table className="applications-table">

            <thead>
              <tr>
                <th>#</th>
                <th>STUDENT NAME</th>
                <th>EMAIL</th>
                <th>PHONE</th>
                <th>COURSE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {applications.length > 0 ? (
                applications.map((item, index) => (
                  <tr key={item._id}>

                    <td>{index + 1}</td>

                    <td>
                      <div className="application-student">
                        <div className="application-avatar">
                          {item.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>

                        <strong>{item.name || "N/A"}</strong>
                      </div>
                    </td>

                    <td>{item.email || "N/A"}</td>

                    <td>{item.phone || "N/A"}</td>

                    <td>
                      <span className="application-course">
                        {item.course || "N/A"}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`application-status ${item.status || "pending"}`}
                      >
                        {item.status || "pending"}
                      </span>
                    </td>

                    <td>
                      <div className="application-actions">

                        <button
                          className="application-approve"
                          disabled={updatingId === item._id}
                          onClick={() =>
                            updateStatus(item._id, "active")
                          }
                        >
                          {updatingId === item._id
                            ? "Please wait..."
                            : "✓ Approve"}
                        </button>

                        <button
                          className="application-reject"
                          disabled={updatingId === item._id}
                          onClick={() =>
                            updateStatus(item._id, "rejected")
                          }
                        >
                          ✕ Reject
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    <div className="applications-empty">
                      <span>📋</span>
                      <h3>No Pending Applications</h3>
                      <p>
                        All applications have been reviewed.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="applications-footer">
          Showing {applications.length} pending applications
        </div>

      </div>
    </div>
  );
}

export default StudentApplications;
