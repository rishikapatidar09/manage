import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function Notices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const { data } = await api.get("/notices");

        setNotices(
          Array.isArray(data)
            ? data
            : data.notices || []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load notices"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  if (loading) {
    return <Loader message="Loading notices..." />;
  }

  return (
    <div className="page-container">
      <h2>Hostel Notices</h2>

      {error && <p className="error-message">{error}</p>}

      <div className="notices-list">
        {notices.length > 0 ? (
          notices.map((notice, index) => (
            <div
              className="notice-card"
              key={notice._id || index}
            >
              <h3>{notice.title}</h3>

              <p>{notice.description}</p>

              <small>
                {notice.createdAt
                  ? new Date(
                      notice.createdAt
                    ).toLocaleDateString()
                  : "Date not available"}
              </small>
            </div>
          ))
        ) : (
          <p>No notices available.</p>
        )}
      </div>
    </div>
  );
}

export default Notices;