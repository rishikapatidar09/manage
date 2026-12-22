
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import useAuth from "../context/useAuth";
import "./AdminLayout.css";

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: "🏠" },
  { name: "Manage Students", path: "/admin/students", icon: "👩‍🎓" },
  { name: "Applications", path: "/admin/applications", icon: "📋" },
  { name: "Manage Rooms", path: "/admin/rooms", icon: "🛏️" },
  { name: "Room Allocation", path: "/admin/room-allocation", icon: "🔑" },
  { name: "Manage Fees", path: "/admin/fees", icon: "💰" },
  { name: "Manage Payments", path: "/admin/payments", icon: "💳" },
  { name: "Manage Complaints", path: "/admin/complaints", icon: "📝" },
  { name: "Manage Leave", path: "/admin/leave", icon: "📅" },
  { name: "Manage Attendance", path: "/admin/attendance", icon: "📊" },
  { name: "Manage Food Menu", path: "/admin/food-menu", icon: "🍽️" },
  { name: "Manage Notices", path: "/admin/notices", icon: "📢" },
];

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>

        <div className="admin-brand">
          <div className="brand-icon">🏡</div>
          <div>
            <h2>Maa Umiya Dham</h2>
            <p>Girls Hostel</p>
          </div>
        </div>

        <div className="admin-profile">
          <div className="profile-avatar">👩🏻‍💼</div>
          <div>
            <h4>{user?.name || "Administrator"}</h4>
            <span>Hostel Admin</span>
          </div>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="admin-menu">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin/dashboard"}
              className={({ isActive }) =>
                isActive ? "admin-menu-link active" : "admin-menu-link"
              }
              onClick={() => setSidebarOpen(false)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <span>↪</span> Logout
        </button>

      </aside>

      {/* Main Content */}
      <div className="admin-main">

        <header className="admin-header">
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>

          <div className="header-title">
            <h3>Admin Dashboard</h3>
            <p>Welcome back! Manage your hostel efficiently.</p>
          </div>

          <div className="header-user">
            <div className="header-avatar">👩🏻</div>
            <div>
              <strong>{user?.name || "Admin"}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>

        <footer className="admin-footer">
          © {new Date().getFullYear()} Maa Umiya Dham Girls Hostel.
          All rights reserved.
        </footer>

      </div>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

    </div>
  );
}

export default AdminLayout;
