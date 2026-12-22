import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function FoodMenu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const { data } = await api.get("/food-menu");

        setMenu(
          Array.isArray(data)
            ? data
            : data.menu || data.foodMenu || []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load food menu"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  if (loading) {
    return <Loader message="Loading food menu..." />;
  }

  return (
    <div className="page-container">
      <h2>Hostel Food Menu</h2>

      {error && <p className="error-message">{error}</p>}

      <div className="food-menu-grid">
        {menu.length > 0 ? (
          menu.map((item, index) => (
            <div
              className="food-card"
              key={item._id || index}
            >
              <h3>{item.day || "Daily Menu"}</h3>

              <p>
                <strong>Breakfast:</strong>{" "}
                {item.breakfast || "Not available"}
              </p>

              <p>
                <strong>Lunch:</strong>{" "}
                {item.lunch || "Not available"}
              </p>

              <p>
                <strong>Snacks:</strong>{" "}
                {item.snacks || "Not available"}
              </p>

              <p>
                <strong>Dinner:</strong>{" "}
                {item.dinner || "Not available"}
              </p>
            </div>
          ))
        ) : (
          <p>No food menu available.</p>
        )}
      </div>
    </div>
  );
}

export default FoodMenu;