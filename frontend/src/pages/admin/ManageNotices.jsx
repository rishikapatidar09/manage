
import { useEffect, useState } from "react";
import adminService from "../../services/adminService";
// import "./ManageNotices.css";

function ManageNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    title: "",
    description: "",
    category: "General",
    expiryDate: ""
  };

  const [formData, setFormData] = useState(initialForm);

  // Fetch Notices
  useEffect(() => {
    let ignore = false;

    const loadNotices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await adminService.getNotices();

        if (!ignore) {
          const data = response.data;
          setNotices(
            Array.isArray(data) ? data : data.notices || []
          );
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
            "Failed to load notices"
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadNotices();

    return () => {
      ignore = true;
    };
  }, []);

  // Handle Input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Add / Update Notice
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please enter title and description");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = {
        ...formData,
        expiryDate: formData.expiryDate || undefined
      };

      if (editingId) {
        const response = await adminService.updateNotice(
          editingId,
          payload
        );

        const updatedNotice =
          response.data.notice || response.data;

        setNotices((prev) =>
          prev.map((notice) =>
            notice._id === editingId
              ? updatedNotice
              : notice
          )
        );
      } else {
        const response = await adminService.addNotice(payload);

        const newNotice =
          response.data.notice || response.data;

        setNotices((prev) => [newNotice, ...prev]);
      }

      setFormData(initialForm);
      setEditingId(null);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save notice"
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit Notice
  const handleEdit = (notice) => {
    setEditingId(notice._id);

    setFormData({
      title: notice.title || "",
      description: notice.description || "",
      category: notice.category || "General",
      expiryDate: notice.expiryDate
        ? new Date(notice.expiryDate)
            .toISOString()
            .split("T")[0]
        : ""
    });

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete Notice
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this notice?"
    );

    if (!confirmDelete) return;

    try {
      await adminService.deleteNotice(id);

      setNotices((prev) =>
        prev.filter((notice) => notice._id !== id)
      );

      if (editingId === id) {
        setEditingId(null);
        setFormData(initialForm);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete notice"
      );
    }
  };

  // Cancel Edit
  const handleCancel = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
  };

  if (loading) {
    return (
      <div className="notice-loading">
        Loading notices...
      </div>
    );
  }

  return (
    <div className="manage-notices-page">

      <div className="notice-header">
        <div>
          <h2>Manage Notices</h2>
          <p>Create and manage hostel announcements.</p>
        </div>
      </div>

      {error && (
        <div className="notice-error">
          {error}
        </div>
      )}

      {/* Notice Form */}

      <div className="notice-form-card">

        <h3>
          {editingId ? "Update Notice" : "Add New Notice"}
        </h3>

        <form onSubmit={handleSubmit}>

          <div className="notice-form-grid">

            <div className="notice-field">
              <label>Notice Title *</label>

              <input
                type="text"
                name="title"
                placeholder="Enter notice title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="notice-field">
              <label>Category *</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="General">General</option>
                <option value="Important">Important</option>
                <option value="Event">Event</option>
                <option value="Holiday">Holiday</option>
                <option value="Fee">Fee</option>
              </select>
            </div>

            <div className="notice-field full-width">
              <label>Description *</label>

              <textarea
                name="description"
                placeholder="Enter notice details..."
                value={formData.description}
                onChange={handleChange}
                rows="5"
                required
              />
            </div>

            <div className="notice-field">
              <label>Expiry Date</label>

              <input
                type="date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="notice-form-actions">

            <button
              type="submit"
              className="notice-save-btn"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Notice"
                  : "Publish Notice"}
            </button>

            {editingId && (
              <button
                type="button"
                className="notice-cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}

          </div>

        </form>
      </div>

      {/* Notice List */}

      <div className="notice-list-card">

        <h3>All Notices ({notices.length})</h3>

        {notices.length === 0 ? (
          <div className="notice-empty">
            <h3>No Notices Found</h3>
            <p>Create your first hostel notice.</p>
          </div>
        ) : (

          <div className="notice-table-wrapper">

            <table className="notice-table">

              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Expiry Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {notices.map((notice) => (

                  <tr key={notice._id}>

                    <td>{notice.title}</td>

                    <td>
                      <span className="notice-category">
                        {notice.category || "General"}
                      </span>
                    </td>

                    <td>{notice.description}</td>

                    <td>
                      {notice.expiryDate
                        ? new Date(
                            notice.expiryDate
                          ).toLocaleDateString()
                        : "No Expiry"}
                    </td>

                    <td>
                      <div className="notice-actions">

                        <button
                          type="button"
                          className="notice-edit-btn"
                          onClick={() => handleEdit(notice)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="notice-delete-btn"
                          onClick={() =>
                            handleDelete(notice._id)
                          }
                        >
                          Delete
                        </button>

                      </div>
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

export default ManageNotices;
