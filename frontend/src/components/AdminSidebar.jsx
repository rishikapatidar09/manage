import { NavLink } from "react-router-dom";

const adminMenu = [
  { name: "Dashboard", path: "/admin", icon: "🏠" },
  { name: "Manage Students", path: "/admin/students", icon: "👨‍🎓" },
  { name: "Applications", path: "/admin/applications", icon: "📋" },
  { name: "Manage Rooms", path: "/admin/rooms", icon: "🛏️" },
  { name: "Room Allocation", path: "/admin/allocation", icon: "🔑" },
  { name: "Manage Fees", path: "/admin/fees", icon: "💰" },
  { name: "Payments", path: "/admin/payments", icon: "💳" },
  { name: "Complaints", path: "/admin/complaints", icon: "📝" },
  { name: "Leave Requests", path: "/admin/leave", icon: "📅" },
  { name: "Attendance", path: "/admin/attendance", icon: "📊" },
  { name: "Food Menu", path: "/admin/food-menu", icon: "🍽️" },
  { name: "Notices", path: "/admin/notices", icon: "📢" },
];

function AdminSidebar() {
  return (
    <aside className="sidebar admin-sidebar">
      <div className="sidebar-logo">
        <h2>Maa Umiya Dham</h2>
        <p>Admin Panel</p>
      </div>

      <nav className="sidebar-menu">
        {adminMenu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/admin"}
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

export default AdminSidebar;