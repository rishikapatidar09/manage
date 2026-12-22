import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function AddComplaint() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "General",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      await api.post("/complaints", form);

      setMessage("Complaint submitted successfully!");

      setTimeout(() => {
        navigate("/student/complaints");
      }, 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to submit complaint"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Add Complaint</h2>

      {message && <p>{message}</p>}

      <form className="profile-form" onSubmit={handleSubmit}>

        <label>Complaint Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter complaint title"
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="General">General</option>
          <option value="Room">Room</option>
          <option value="Food">Food</option>
          <option value="Electricity">Electricity</option>
          <option value="Water">Water</option>
          <option value="Cleaning">Cleaning</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe your complaint"
          rows="5"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Complaint"}
        </button>

      </form>
    </div>
  );
}

export default AddComplaint;