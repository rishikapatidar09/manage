
import { useEffect, useState } from "react";
import adminService from "../../services/adminService";
// import "./ManageFoodMenu.css";

function ManageFoodMenu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    day: "",
    mealType: "Breakfast",
    items: "",
    description: ""
  };

  const [formData, setFormData] = useState(initialForm);

  // Fetch Food Menu
  useEffect(() => {
    let ignore = false;

    const loadMenu = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await adminService.getFoodMenu();

        if (!ignore) {
          const data = response.data;
          setMenu(Array.isArray(data) ? data : data.menu || []);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
            "Failed to load food menu"
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadMenu();

    return () => {
      ignore = true;
    };
  }, []);

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Add / Update Food Menu
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.day || !formData.items.trim()) {
      setError("Please fill all required fields");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = {
        ...formData,
        items: formData.items
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      };

      if (editingId) {
        const response = await adminService.updateFoodMenu(
          editingId,
          payload
        );

        const updatedMenu = response.data.menu || response.data;

        setMenu((prev) =>
          prev.map((item) =>
            item._id === editingId ? updatedMenu : item
          )
        );
      } else {
        const response = await adminService.addFoodMenu(payload);

        const newMenu = response.data.menu || response.data;

        setMenu((prev) => [...prev, newMenu]);
      }

      setFormData(initialForm);
      setEditingId(null);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save food menu"
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit Food Menu
  const handleEdit = (item) => {
    setEditingId(item._id);

    setFormData({
      day: item.day || "",
      mealType: item.mealType || "Breakfast",
      items: Array.isArray(item.items)
        ? item.items.join(", ")
        : item.items || "",
      description: item.description || ""
    });

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete Food Menu
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food menu?"
    );

    if (!confirmDelete) return;

    try {
      await adminService.deleteFoodMenu(id);

      setMenu((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete food menu"
      );
    }
  };

  // Cancel Editing
  const handleCancel = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
  };

  if (loading) {
    return (
      <div className="food-loading">
        Loading food menu...
      </div>
    );
  }

  return (
    <div className="manage-food-page">

      <div className="food-header">
        <div>
          <h2>Manage Food Menu</h2>
          <p>Manage hostel daily meals and food schedules.</p>
        </div>
      </div>

      {error && (
        <div className="food-error">
          {error}
        </div>
      )}

      {/* Add / Edit Form */}

      <div className="food-form-card">
        <h3>
          {editingId ? "Update Food Menu" : "Add New Food Menu"}
        </h3>

        <form onSubmit={handleSubmit}>

          <div className="food-form-grid">

            <div className="food-field">
              <label>Day *</label>

              <select
                name="day"
                value={formData.day}
                onChange={handleChange}
                required
              >
                <option value="">Select Day</option>
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
                <option value="Saturday">Saturday</option>
                <option value="Sunday">Sunday</option>
              </select>
            </div>

            <div className="food-field">
              <label>Meal Type *</label>

              <select
                name="mealType"
                value={formData.mealType}
                onChange={handleChange}
                required
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Snacks">Snacks</option>
                <option value="Dinner">Dinner</option>
              </select>
            </div>

            <div className="food-field full-width">
              <label>Food Items *</label>

              <input
                type="text"
                name="items"
                placeholder="Dal, Rice, Roti, Sabji"
                value={formData.items}
                onChange={handleChange}
                required
              />

              <small>
                Enter food items separated by commas.
              </small>
            </div>

            <div className="food-field full-width">
              <label>Description</label>

              <textarea
                name="description"
                placeholder="Enter food description..."
                value={formData.description}
                onChange={handleChange}
                rows="3"
              />
            </div>

          </div>

          <div className="food-form-actions">

            <button
              type="submit"
              disabled={saving}
              className="food-save-btn"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Menu"
                  : "Add Menu"}
            </button>

            {editingId && (
              <button
                type="button"
                className="food-cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}

          </div>
        </form>
      </div>

      {/* Food Menu Table */}

      <div className="food-table-card">

        <h3>Food Menu List</h3>

        {menu.length === 0 ? (
          <div className="food-empty">
            <h3>No Food Menu Found</h3>
            <p>Add your first food menu above.</p>
          </div>
        ) : (

          <div className="food-table-wrapper">

            <table className="food-table">

              <thead>
                <tr>
                  <th>Day</th>
                  <th>Meal Type</th>
                  <th>Food Items</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {menu.map((item) => (

                  <tr key={item._id}>

                    <td>{item.day}</td>

                    <td>
                      <span className="meal-badge">
                        {item.mealType}
                      </span>
                    </td>

                    <td>
                      {Array.isArray(item.items)
                        ? item.items.join(", ")
                        : item.items}
                    </td>

                    <td>
                      {item.description || "-"}
                    </td>

                    <td>
                      <div className="food-action-buttons">

                        <button
                          type="button"
                          className="food-edit-btn"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="food-delete-btn"
                          onClick={() => handleDelete(item._id)}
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

export default ManageFoodMenu;
