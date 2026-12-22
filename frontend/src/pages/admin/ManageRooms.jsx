
import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

const initialForm = {
  roomNumber: "",
  roomType: "single",
  capacity: 1,
  floor: "Ground Floor",
  monthlyRent: "",
  facilities: "",
  status: "available",
};
function ManageRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);

  // FETCH ROOMS FROM BACKEND
const requestRooms = async () => {
  const response = await api.get("/admin/rooms");

  return Array.isArray(response.data)
    ? response.data
    : response.data.rooms || [];
};
  // INITIAL DATA FETCH
  useEffect(() => {
    let isMounted = true;

    const loadRooms = async () => {
      try {
        const roomData = await requestRooms();

        if (isMounted) {
          setRooms(roomData);
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
            "Failed to load rooms"
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadRooms();

    return () => {
      isMounted = false;
    };
  }, []);

  // REFRESH ROOMS
  const fetchRooms = async () => {
    try {
      const roomData = await requestRooms();
      setRooms(roomData);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to refresh rooms"
      );
    }
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // RESET FORM
  const resetForm = () => {
    setForm({ ...initialForm });
    setEditingId(null);
    setMessage("");
    setError("");
  };

  // ADD / UPDATE ROOM
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.roomNumber.trim()) {
      setError("Please enter room number");
      return;
    }

    if (Number(form.capacity) < 1) {
      setError("Capacity must be at least 1");
      return;
    }

    if (
      form.monthlyRent === "" ||
      Number(form.monthlyRent) < 0
    ) {
      setError("Please enter a valid monthly rent");
      return;
    }

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const roomData = {
        roomNumber: form.roomNumber.trim(),
        roomType: form.roomType,
        capacity: Number(form.capacity),
        floor: form.floor,
        monthlyRent: Number(form.monthlyRent),
        facilities: form.facilities
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        status: form.status,
      };

      if (editingId) {
        await api.put(
          `/admin/rooms/${editingId}`,
          roomData
        );

        setMessage("Room updated successfully!");
      } else {
        await api.post("/admin/rooms", roomData);

        setMessage("Room added successfully!");
      }

      setForm({ ...initialForm });
      setEditingId(null);

      await fetchRooms();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to save room"
      );
    } finally {
      setSaving(false);
    }
  };

  // EDIT ROOM
  const editRoom = (room) => {
    setEditingId(room._id);

    setForm({
      roomNumber: room.roomNumber || "",
      roomType: room.roomType || "single",
      capacity: room.capacity || 1,
      floor: room.floor || "Ground Floor",
      monthlyRent: room.monthlyRent ?? "",
      facilities: Array.isArray(room.facilities)
        ? room.facilities.join(", ")
        : "",
      status: room.status || "available",
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE ROOM
  const deleteRoom = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this room?"
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setMessage("");

      await api.delete(`/admin/rooms/${id}`);

      setMessage("Room deleted successfully!");

      await fetchRooms();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to delete room"
      );
    }
  };

  if (loading) {
    return <Loader message="Loading rooms..." />;
  }

  return (
    <div className="manage-rooms-page">

      {/* HEADER */}
      <div className="rooms-header">
        <div>
          <span className="rooms-subtitle">
            HOSTEL MANAGEMENT
          </span>

          <h2>Manage Rooms</h2>

          <p>
            Add, update and manage hostel rooms.
          </p>
        </div>

        <div className="total-rooms">
          <span>Total Rooms</span>
          <strong>{rooms.length}</strong>
        </div>
      </div>

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="room-alert success-alert">
          {message}
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div className="room-alert error-alert">
          {error}
        </div>
      )}

      {/* ROOM FORM */}
      <div className="room-form-card">

        <div className="room-section-heading">
          <div>
            <h3>
              {editingId ? "Update Room" : "Add New Room"}
            </h3>

            <p>
              Enter all room details below.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="room-form-grid">

            {/* ROOM NUMBER */}
            <div className="room-field">
              <label>Room Number *</label>

              <input
                type="text"
                name="roomNumber"
                placeholder="e.g. 202"
                value={form.roomNumber}
                onChange={handleChange}
                required
              />
            </div>

            {/* ROOM TYPE */}
            <div className="room-field">
              <label>Room Type *</label>

              <select
                name="roomType"
                value={form.roomType}
                onChange={handleChange}
                required
              >
                <option value="single">Single</option>
                <option value="double">Double</option>
                <option value="triple">Triple</option>
              </select>
            </div>

            {/* CAPACITY */}
            <div className="room-field">
              <label>Capacity *</label>

              <input
                type="number"
                name="capacity"
                min="1"
                value={form.capacity}
                onChange={handleChange}
                required
              />
            </div>

            {/* FLOOR */}
            <div className="room-field">

  <label>Floor</label>

  <select
    name="floor"
    value={form.floor}
    onChange={handleChange}
    required
  >
    <option value="">Select Floor</option>
    <option value="Ground Floor">Ground Floor</option>
    <option value="First Floor">First Floor</option>
    <option value="Second Floor">Second Floor</option>
    <option value="Third Floor">Third Floor</option>
  </select>
</div>            {/* MONTHLY RENT */}
            <div className="room-field">
              <label>Monthly Rent (₹) *</label>

              <input
                type="number"
                name="monthlyRent"
                min="0"
                placeholder="e.g. 4500"
                value={form.monthlyRent}
                onChange={handleChange}
                required
              />
            </div>

            {/* STATUS */}
            <div className="room-field">
              <label>Status *</label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                required
              >
                <option value="available">
                  Available
                </option>

                <option value="full">
                  Full
                </option>

                <option value="maintenance">
                  Maintenance
                </option>
              </select>
            </div>

            {/* FACILITIES */}
            <div className="room-field full-width">
              <label>Facilities</label>

              <input
                type="text"
                name="facilities"
                placeholder="WiFi, Fan, Wardrobe, Study Table"
                value={form.facilities}
                onChange={handleChange}
              />

              <small>
                Enter facilities separated by commas.
              </small>
            </div>

          </div>

          {/* FORM BUTTONS */}
          <div className="room-form-actions">

            <button
              type="submit"
              className="room-submit-btn"
              disabled={saving}
            >
              {saving
                ? "Please wait..."
                : editingId
                ? "Update Room"
                : "Add Room"}
            </button>

            {editingId && (
              <button
                type="button"
                className="room-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </div>

        </form>
      </div>

      {/* ROOMS TABLE */}
      <div className="rooms-table-card">

        <div className="room-section-heading">
          <div>
            <h3>All Rooms</h3>

            <p>
              Manage all registered hostel rooms.
            </p>
          </div>
        </div>

        <div className="rooms-table-wrapper">

          <table className="rooms-table">

            <thead>
              <tr>
                <th>Room No.</th>
                <th>Type</th>
                <th>Capacity</th>
                <th>Floor</th>
                <th>Monthly Rent</th>
                <th>Facilities</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {rooms.map((room) => (

                <tr key={room._id}>

                  <td className="room-number">
                    {room.roomNumber}
                  </td>

                  <td>
                    {room.roomType
                      ? room.roomType.charAt(0).toUpperCase() +
                        room.roomType.slice(1)
                      : "N/A"}
                  </td>

                  <td>{room.capacity}</td>

                  <td>{room.floor || "N/A"}</td>

                  <td>
                    ₹
                    {Number(
                      room.monthlyRent || 0
                    ).toLocaleString("en-IN")}
                  </td>

                  <td>
                    <div className="facility-list">
                      {room.facilities?.length
                        ? room.facilities.join(", ")
                        : "N/A"}
                    </div>
                  </td>

                  <td>
                    <span
                      className={`room-status ${room.status}`}
                    >
                      {room.status}
                    </span>
                  </td>

                  <td>
                    <div className="room-action-buttons">

                      <button
                        type="button"
                        className="room-edit-btn"
                        onClick={() => editRoom(room)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="room-delete-btn"
                        onClick={() => deleteRoom(room._id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>

              ))}

              {rooms.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="empty-rooms"
                  >
                    No rooms available.
                    Add your first room.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default ManageRooms;
