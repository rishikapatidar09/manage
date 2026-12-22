
import { useEffect, useState } from "react";
import adminService from "../../services/adminService";

function ManageComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const loadComplaints = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await adminService.getComplaints();

        if (!ignore) {
          setComplaints(response.data);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
            "Failed to load complaints"
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadComplaints();

    return () => {
      ignore = true;
    };
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await adminService.updateComplaintStatus(id, status);

      setComplaints((prev) =>
        prev.map((complaint) =>
          complaint._id === id
            ? { ...complaint, status }
            : complaint
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to update complaint"
      );
    }
  };

  if (loading) return <p>Loading complaints...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="admin-page">
      <h2>Manage Complaints</h2>

      {complaints.length === 0 ? (
        <p>No complaints found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((complaint) => (
              <tr key={complaint._id}>
                <td>{complaint.title}</td>
                <td>{complaint.description}</td>
                <td>{complaint.status}</td>
                <td>
                  <select
                    value={complaint.status}
                    onChange={(e) =>
                      updateStatus(
                        complaint._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ManageComplaints;
