import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/student", icon: "🏠" },
  { name: "My Profile", path: "/student/profile", icon: "👤" },
  { name: "My Room", path: "/student/room", icon: "🛏️" },
  { name: "My Fees", path: "/student/fees", icon: "💰" },
  { name: "Payment History", path: "/student/payments", icon: "💳" },
  { name: "Complaints", path: "/student/complaints", icon: "📝" },
  { name: "Leave Request", path: "/student/leave", icon: "📅" },
  { name: "Attendance", path: "/student/attendance", icon: "📊" },
  { name: "Food Menu", path: "/student/food-menu", icon: "🍽️" },
  { name: "Notices", path: "/student/notices", icon: "📢" },
  {name: "Room Allocation",path: "/admin/room-allocation",icon: "🛏️"}
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>Maa Umiya Dham</h2>
        <p>Student Panel</p>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/student"}
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;