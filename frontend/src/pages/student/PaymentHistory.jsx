import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const { data } = await api.get("/payments/my");

        setPayments(
          Array.isArray(data) ? data : data.payments || []
        );
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load payment history"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  if (loading) {
    return <Loader message="Loading payment history..." />;
  }

  return (
    <div className="page-container">
      <h2>Payment History</h2>

      {error && <p className="error-message">{error}</p>}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Transaction ID</th>
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.length > 0 ? (
              payments.map((payment, index) => (
                <tr key={payment._id || index}>
                  <td>{index + 1}</td>
                  <td>
                    {payment.transactionId ||
                      payment.paymentId ||
                      "N/A"}
                  </td>
                  <td>₹{payment.amount || 0}</td>
                  <td>{payment.paymentMethod || "N/A"}</td>
                  <td>
                    {payment.createdAt
                      ? new Date(
                          payment.createdAt
                        ).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>
                    <span className="status-badge">
                      {payment.status || "Pending"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">
                  No payment records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PaymentHistory;