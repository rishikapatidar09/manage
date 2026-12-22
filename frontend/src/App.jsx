
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Authentication
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Public Layout
import PublicLayout from "./layouts/PublicLayout.jsx";

// Student Layout
import StudentLayout from "./layouts/StudentLayout.jsx";

// Admin Layout
import AdminLayout from "./layouts/AdminLayout.jsx";

// Authentication Pages
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";

// Public Pages
import Home from "./pages/public/Home.jsx";
import About from "./pages/public/About.jsx";
import Rooms from "./pages/public/Rooms.jsx";
import Facilities from "./pages/public/Facilities.jsx";
import Gallery from "./pages/public/Gallery.jsx";
import Contact from "./pages/public/Contact.jsx";
import ApplyHostel from "./pages/public/ApplyHostel.jsx";

// Student Pages
import StudentDashboard from "./pages/student/StudentDashboard.jsx";
import MyProfile from "./pages/student/MyProfile.jsx";
import MyRoom from "./pages/student/MyRoom.jsx";
import MyFees from "./pages/student/MyFees.jsx";
import PaymentHistory from "./pages/student/PaymentHistory.jsx";
import MyComplaints from "./pages/student/MyComplaints.jsx";
import AddComplaint from "./pages/student/AddComplaint.jsx";
import LeaveRequest from "./pages/student/LeaveRequest.jsx";
import Attendance from "./pages/student/Attendance.jsx";
import FoodMenu from "./pages/student/FoodMenu.jsx";
import Notices from "./pages/student/Notices.jsx";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import ManageStudents from "./pages/admin/ManageStudents.jsx";
import StudentApplications from "./pages/admin/StudentApplications.jsx";
import ManageRooms from "./pages/admin/ManageRooms.jsx";
import RoomAllocation from "./pages/admin/RoomAllocation.jsx";
import ManageFees from "./pages/admin/ManageFees.jsx";
import ManagePayments from "./pages/admin/ManagePayments.jsx";
import ManageComplaints from "./pages/admin/ManageComplaints.jsx";
import ManageLeave from "./pages/admin/ManageLeave.jsx";
import ManageAttendance from "./pages/admin/ManageAttendance.jsx";
import ManageFoodMenu from "./pages/admin/ManageFoodMenu.jsx";
import ManageNotices from "./pages/admin/ManageNotices.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>

        {/* PUBLIC WEBSITE ROUTES */}

        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/apply-hostel" element={<ApplyHostel />} />
        </Route>

        {/* AUTHENTICATION ROUTES */}

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* STUDENT PANEL ROUTES */}

        <Route
          element={<ProtectedRoute allowedRole="student" />}
        >
          <Route path="/student" element={<StudentLayout />}>

            <Route
              index
              element={<Navigate to="dashboard" replace />}
            />

            <Route
              path="dashboard"
              element={<StudentDashboard />}
            />

            <Route path="profile" element={<MyProfile />} />
            <Route path="room" element={<MyRoom />} />
            <Route path="fees" element={<MyFees />} />
            <Route path="payments" element={<PaymentHistory />} />
            <Route path="complaints" element={<MyComplaints />} />
            <Route path="add-complaint" element={<AddComplaint />} />
            <Route path="leaves" element={<LeaveRequest />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="food-menu" element={<FoodMenu />} />
            <Route path="notices" element={<Notices />} />

          </Route>
        </Route>

        {/* ADMIN PANEL ROUTES */}

        <Route
          element={<ProtectedRoute allowedRole="admin" />}
        >
          <Route path="/admin" element={<AdminLayout />}>

            <Route
              index
              element={<Navigate to="dashboard" replace />}
            />

            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />
             <Route
    path="room-allocation"
    element={<RoomAllocation />}
          />
            <Route path="students" element={<ManageStudents />} />

            <Route
              path="applications"
              element={<StudentApplications />}
            />

            <Route path="rooms" element={<ManageRooms />} />

            <Route
              path="allocation"
              element={<RoomAllocation />}
            />

            <Route path="fees" element={<ManageFees />} />

            <Route path="payments" element={<ManagePayments />} />

            <Route
              path="complaints"
              element={<ManageComplaints />}
            />

            <Route path="leave" element={<ManageLeave />} />

            <Route
              path="attendance"
              element={<ManageAttendance />}
            />

            <Route
              path="food-menu"
              element={<ManageFoodMenu />}
            />

            <Route
              path="notices"
              element={<ManageNotices />}
            />

          </Route>
        </Route>

        {/* PAGE NOT FOUND */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
