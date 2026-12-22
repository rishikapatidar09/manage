import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function AdminDashboard() {
  const [stats, setStats] = useState({
    students: 0,
    rooms: 0,
    complaints: 0,
    payments: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const endpoints = [
          "/admin/students",
          "/admin/rooms",
          "/admin/complaints",
          "/admin/payments",
        ];

        const results = await Promise.allSettled(
          endpoints.map((url) => api.get(url))
        );

        const getArray = (result, key) => {
          if (result.status !== "fulfilled") return [];

          const data = result.value.data;

          if (Array.isArray(data)) return data;

          return data[key] || data.data || [];
        };

        setStats({
          students: getArray(results[0], "students").length,
          rooms: getArray(results[1], "rooms").length,
          complaints: getArray(results[2], "complaints").length,
          payments: getArray(results[3], "payments").length,
        });

        if (results.every((item) => item.status === "rejected")) {
          setError("Unable to load admin dashboard.");
        }
      } catch  {
        setError("Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <Loader message="Loading admin dashboard..." />;
  }

  return (
    <div className="page-container">
      <h2>Admin Dashboard</h2>
      <p>Welcome to Maa Umiya Dham Hostel Admin Panel.</p>

      {error && <p className="error-message">{error}</p>}

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>Total Students</h3>
          <h2>{stats.students}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Rooms</h3>
          <h2>{stats.rooms}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Complaints</h3>
          <h2>{stats.complaints}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Payments</h3>
          <h2>{stats.payments}</h2>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;