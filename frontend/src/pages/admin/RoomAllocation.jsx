import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function RoomAllocation() {
  const [students, setStudents] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    studentId: "",
    roomId: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentRes, roomRes] = await Promise.all([
          api.get("/admin/students"),
          api.get("/admin/rooms"),
        ]);

        const studentData = studentRes.data;
        const roomData = roomRes.data;

        setStudents(
          Array.isArray(studentData)
            ? studentData
            : studentData.students || []
        );

        setRooms(
          Array.isArray(roomData)
            ? roomData
            : roomData.rooms || []
        );
      } catch (err) {
        setMessage(
          err.response?.data?.message || "Failed to load allocation data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      await api.post("/admin/room-allocation", form);

      setMessage("Room allocated successfully!");

      setForm({
        studentId: "",
        roomId: "",
      });
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Room allocation failed"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader message="Loading allocation data..." />;

  return (
    <div className="page-container">
      <h2>Room Allocation</h2>

      {message && <p>{message}</p>}

      <form className="profile-form" onSubmit={handleSubmit}>
        <label>Select Student</label>

        <select
          value={form.studentId}
          onChange={(e) =>
            setForm({ ...form, studentId: e.target.value })
          }
          required
        >
          <option value="">Select Student</option>

          {students.map((student) => (
            <option key={student._id} value={student._id}>
              {student.name} - {student.email}
            </option>
          ))}
        </select>

        <label>Select Room</label>

        <select
          value={form.roomId}
          onChange={(e) =>
            setForm({ ...form, roomId: e.target.value })
          }
          required
        >
          <option value="">Select Room</option>

          {rooms.map((room) => (
            <option key={room._id} value={room._id}>
              {room.roomNumber} - {room.roomType}
            </option>
          ))}
        </select>

        <button disabled={saving}>
          {saving ? "Allocating..." : "Allocate Room"}
        </button>
      </form>
    </div>
  );
}

export default RoomAllocation;