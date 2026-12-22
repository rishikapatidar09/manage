import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";
import useAuth from "../../context/useAuth";

function StudentDashboard() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [fees, setFees] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const results = await Promise.allSettled([
          api.get("/students/profile"),
          api.get("/fees/my"),
          api.get("/complaints/my"),
          api.get("/leaves/my"),
        ]);

        const [profileRes, feesRes, complaintsRes, leavesRes] = results;

        if (profileRes.status === "fulfilled") {
          setProfile(
            profileRes.value.data.student ||
            profileRes.value.data
          );
        }

        if (feesRes.status === "fulfilled") {
          const data = feesRes.value.data;
          setFees(Array.isArray(data) ? data : data.fees || []);
        }

        if (complaintsRes.status === "fulfilled") {
          const data = complaintsRes.value.data;
          setComplaints(
            Array.isArray(data) ? data : data.complaints || []
          );
        }

        if (leavesRes.status === "fulfilled") {
          const data = leavesRes.value.data;
          setLeaves(Array.isArray(data) ? data : data.leaves || []);
        }

        if (results.every((r) => r.status === "rejected")) {
          setError("Unable to load dashboard. Please try again.");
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
    return <Loader message="Loading student dashboard..." />;
  }

  const totalFees = fees.reduce(
    (sum, fee) => sum + Number(fee.amount || 0),
    0
  );

  return (
    <div className="dashboard-page">
      <h2>Welcome, {profile?.name || user?.name || "Student"}!</h2>
      <p>Welcome to Maa Umiya Dham Hostel Student Panel.</p>

      {error && <p className="error-message">{error}</p>}

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>My Room</h3>
          <h2>{profile?.room?.roomNumber || "Not Allocated"}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Fees</h3>
          <h2>₹{totalFees}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Complaints</h3>
          <h2>{complaints.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Leave Requests</h3>
          <h2>{leaves.length}</h2>
        </div>

      </div>

      <div className="dashboard-profile">
        <h3>Student Information</h3>

        <p>Name: {profile?.name || user?.name || "N/A"}</p>
        <p>Email: {profile?.email || user?.email || "N/A"}</p>
        <p>Phone: {profile?.phone || "N/A"}</p>
        <p>Course: {profile?.course || "N/A"}</p>
      </div>
    </div>
  );
}

export default StudentDashboard;