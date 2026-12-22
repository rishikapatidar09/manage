import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function StudentLayout() {
  return (
    <div className="student-layout">

      <Sidebar />

      <div className="student-main">

        <Navbar />

        <main className="student-content">
          <Outlet />
        </main>

        <Footer />

      </div>

    </div>
  );
}

export default StudentLayout;