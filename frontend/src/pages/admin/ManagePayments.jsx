
import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function ManagePayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const { data } = await api.get("/admin/payments");

        setPayments(Array.isArray(data) ? data : data.payments || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load payments"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  if (loading) {
    return <Loader message="Loading payments..." />;
  }

  return (
    <div className="page-container">
      <h2>Manage Payments</h2>

      {error && <p className="error-message">{error}</p>}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Email</th>
              <th>Fee Title</th>
              <th>Transaction ID</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment, index) => (
              <tr key={payment._id}>
                <td>{index + 1}</td>

                <td>
                  {payment.student?.user?.name || "N/A"}
                </td>

                <td>
                  {payment.student?.user?.email || "N/A"}
                </td>

                <td>
                  {payment.fee?.title || "Fee record not found"}
                 </td>

                <td>
                  {payment.transactionRef || "N/A"}
                </td>

                <td>₹{payment.amount || 0}</td>

                <td>
                  {payment.method || "cash"}
                </td>

                <td>
                  {payment.receivedAt
                    ? new Date(payment.receivedAt).toLocaleDateString("en-IN")
                    : "N/A"}
                </td>

             <td>
               {payment.fee?.status || "Fee record not found"}
                   </td>     
                            </tr>
            ))}
            

            {payments.length === 0 && (
              <tr>
                <td colSpan="9">
                  No payments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManagePayments;
