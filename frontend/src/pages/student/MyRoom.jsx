import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function MyRoom() {
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const { data } = await api.get("/students/profile");

        const student = data.student || data;
        setRoom(student.room || null);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load room details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, []);

  if (loading) return <Loader message="Loading room details..." />;

  return (
    <div className="page-container">
      <h2>My Room Details</h2>

      {error && <p>{error}</p>}

      {room ? (
        <div className="dashboard-profile">
          <p>Room Number: {room.roomNumber || "N/A"}</p>
          <p>Room Type: {room.roomType || "N/A"}</p>
          <p>Floor: {room.floor || "N/A"}</p>
          <p>Capacity: {room.capacity || "N/A"}</p>
        </div>
      ) : (
        <p>No room has been allocated yet.</p>
      )}
    </div>
  );
}

export default MyRoom;