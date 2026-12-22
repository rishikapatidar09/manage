import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function ManageFees() {
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    student: "",
    title: "",
    amount: "",
    month: "",
    dueDate: ""
  });

  // Calculate Total Amount
  const totalAmount = fees.reduce(
    (total, fee) => total + Number(fee.amount || 0),
    0
  );

  // Calculate Paid Amount
  const paidAmount = fees.reduce(
    (total, fee) =>
      fee.status?.toLowerCase() === "paid"
        ? total + Number(fee.amount || 0)
        : total,
    0
  );

  // Calculate Pending Amount
  const pendingAmount = fees.reduce(
    (total, fee) =>
      fee.status?.toLowerCase() !== "paid"
        ? total + Number(fee.amount || 0)
        : total,
    0
  );

  // Currency Format
  const formatAmount = (amount) =>
    `₹${amount.toLocaleString("en-IN")}`;

  // Fetch Fees and Students
  const fetchData = async () => {
    try {
      const [feeRes, studentRes] = await Promise.all([
        api.get("/fees"),
        api.get("/admin/students")
      ]);

      setFees(
        Array.isArray(feeRes.data)
          ? feeRes.data
          : feeRes.data.fees || []
      );

      setStudents(
        Array.isArray(studentRes.data)
          ? studentRes.data
          : studentRes.data.students || []
      );

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Failed to load fees and students"
      );
    }
  };

  // Initial Data Loading
  useEffect(() => {
    const loadData = async () => {
      try {
        const [feeRes, studentRes] = await Promise.all([
          api.get("/fees"),
          api.get("/admin/students")
        ]);

        setFees(
          Array.isArray(feeRes.data)
            ? feeRes.data
            : feeRes.data.fees || []
        );

        setStudents(
          Array.isArray(studentRes.data)
            ? studentRes.data
            : studentRes.data.students || []
        );

      } catch (error) {
        setMessage(
          error.response?.data?.message ||
          "Failed to load fees and students"
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Create Fee
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.student) {
      setMessage("Please select a student");
      return;
    }

    if (!form.title.trim() || !form.amount || !form.month) {
      setMessage("Please fill all required fields");
      return;
    }

    if (!form.dueDate) {
      setMessage("Please select due date");
      return;
    }

    if (Number(form.amount) <= 0) {
      setMessage("Amount must be greater than zero");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const payload = {
        student: form.student,
        title: form.title.trim(),
        amount: Number(form.amount),
        month: form.month,
        dueDate: form.dueDate
      };

      await api.post("/fees", payload);

      setMessage("Fee created successfully!");

      setForm({
        student: "",
        title: "",
        amount: "",
        month: "",
        dueDate: ""
      });

      await fetchData();

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Failed to create fee"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete Fee
  const deleteFee = async (id) => {
    if (!window.confirm("Delete this fee record?")) {
      return;
    }

    try {
      await api.delete(`/fees/${id}`);

      setFees((prev) =>
        prev.filter((fee) => fee._id !== id)
      );

      setMessage("Fee deleted successfully!");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Failed to delete fee"
      );
    }
  };

  if (loading) {
    return <Loader message="Loading fees..." />;
  }

  return (
    <div className="page-container manage-fees-page">

      <h2>Manage Fees</h2>

      {message && (
        <p>{message}</p>
      )}

      {/* Fee Summary Cards */}
      <div className="fee-summary-grid">

        {/* Total Amount */}
        <div className="fee-summary-card total-fee-card">
          <div className="fee-card-icon">₹</div>

          <div>
            <p>Total Amount</p>
            <h3>{formatAmount(totalAmount)}</h3>
          </div>
        </div>

        {/* Paid Amount */}
        <div className="fee-summary-card paid-fee-card">
          <div className="fee-card-icon">✓</div>

          <div>
            <p>Paid Amount</p>
            <h3>{formatAmount(paidAmount)}</h3>
          </div>
        </div>

        {/* Pending Amount */}
        <div className="fee-summary-card pending-fee-card">
          <div className="fee-card-icon">⌛</div>

          <div>
            <p>Pending Amount</p>
            <h3>{formatAmount(pendingAmount)}</h3>
          </div>
        </div>

      </div>

      {/* Add Fee Form */}
      <form
        className="profile-form"
        onSubmit={handleSubmit}
      >

        <label>Select Student</label>

        <select
          name="student"
          value={form.student}
          onChange={handleChange}
          required
        >
          <option value="">Select Student</option>

          {students.map((student) => (
            <option
              key={student._id}
              value={student._id}
            >
              {student.name} - {student.email}
            </option>
          ))}
        </select>

        <label>Fee Description</label>

        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter fee description"
          required
        />

        <label>Amount</label>

        <input
          type="number"
          name="amount"
          min="1"
          value={form.amount}
          onChange={handleChange}
          placeholder="Enter amount"
          required
        />

        <label>Month</label>

        <input
          type="month"
          name="month"
          value={form.month}
          onChange={handleChange}
          required
        />

        <label>Due Date</label>

        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          disabled={saving}
        >
          {saving ? "Creating..." : "Create Fee"}
        </button>

      </form>

      {/* All Fee Records */}
      <h3>All Fee Records</h3>

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>Student</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Month</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {fees.map((fee) => (
              <tr key={fee._id}>

                <td>
                  {fee.student?.user?.name ||
                    fee.student?.name ||
                    "Unknown Student"}
                </td>

                <td>
                  {fee.title || "N/A"}
                </td>

                <td>
                  {formatAmount(Number(fee.amount || 0))}
                </td>

                <td>
                  {fee.month || "N/A"}
                </td>

                <td>
                  {fee.dueDate
                    ? new Date(
                        fee.dueDate
                      ).toLocaleDateString("en-IN")
                    : "N/A"}
                </td>

                <td>
                  <span
                    className={
                      fee.status?.toLowerCase() === "paid"
                        ? "fee-status-paid"
                        : "fee-status-pending"
                    }
                  >
                    {fee.status || "Pending"}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteFee(fee._id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

            {fees.length === 0 && (
              <tr>
                <td colSpan="7">
                  No fee records found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ManageFees;
