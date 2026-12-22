import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function MyFees() {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const { data } = await api.get("/fees/my");

        setFees(Array.isArray(data) ? data : data.fees || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load fees");
      } finally {
        setLoading(false);
      }
    };

    fetchFees();
  }, []);

  if (loading) return <Loader message="Loading fees..." />;

  const total = fees.reduce(
    (sum, fee) => sum + Number(fee.amount || 0),
    0
  );

  return (
    <div className="page-container">
      <h2>My Fees</h2>

      {error && <p className="error-message">{error}</p>}

      <h3>Total Fees: ₹{total}</h3>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Due Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {fees.length > 0 ? (
              fees.map((fee, index) => (
                <tr key={fee._id || index}>
                  <td>{index + 1}</td>
                  <td>{fee.description || fee.feeType || "Hostel Fee"}</td>
                  <td>₹{fee.amount}</td>
                  <td>
                    {fee.dueDate
                      ? new Date(fee.dueDate).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>{fee.status || "Pending"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No fee records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MyFees;