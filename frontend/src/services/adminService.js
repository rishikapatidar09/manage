
import api from "./api";

const adminService = {
  // =========================
  // DASHBOARD
  // =========================
  getDashboardStats: () => api.get("/admin/dashboard"),

  // =========================
  // STUDENTS
  // =========================
  getStudents: () => api.get("/students"),

  getStudentById: (id) => api.get(`/students/${id}`),

  updateStudent: (id, data) =>
    api.put(`/students/${id}`, data),

  deleteStudent: (id) =>
    api.delete(`/students/${id}`),

  // =========================
  // STUDENT APPLICATIONS
  // =========================
  getApplications: () => api.get("/applications"),

  updateApplicationStatus: (id, status) =>
    api.put(`/applications/${id}/status`, { status }),

  deleteApplication: (id) =>
    api.delete(`/applications/${id}`),

  // =========================
  // ROOMS
  // =========================
  getRooms: () => api.get("/rooms"),

  getRoomById: (id) => api.get(`/rooms/${id}`),

  addRoom: (data) => api.post("/rooms", data),

  updateRoom: (id, data) =>
    api.put(`/rooms/${id}`, data),

  deleteRoom: (id) =>
    api.delete(`/rooms/${id}`),

  // =========================
  // ROOM ALLOCATION
  // =========================
  getRoomAllocations: () => api.get("/room-allocations"),

  allocateRoom: (data) =>
    api.post("/room-allocations", data),

  updateRoomAllocation: (id, data) =>
    api.put(`/room-allocations/${id}`, data),

  removeRoomAllocation: (id) =>
    api.delete(`/room-allocations/${id}`),

  // =========================
  // FEES
  // =========================
  getFees: () => api.get("/fees"),

  addFee: (data) => api.post("/fees", data),

  updateFee: (id, data) =>
    api.put(`/fees/${id}`, data),

  deleteFee: (id) =>
    api.delete(`/fees/${id}`),

  // =========================
  // PAYMENTS
  // =========================
  getPayments: () => api.get("/payments"),

  updatePaymentStatus: (id, status) =>
    api.put(`/payments/${id}/status`, { status }),

  // =========================
  // COMPLAINTS
  // =========================
  // getComplaints: () => api.get("/complaints"),

  // updateComplaintStatus: (id, status) =>
  //   api.put(`/complaints/${id}/status`, { status }),
    
getComplaints: () => api.get("/complaints"),

updateComplaintStatus: (id, status) =>
  api.patch(`/complaints/${id}/status`, { status }),

  deleteComplaint: (id) =>
    api.delete(`/complaints/${id}`),

  // =========================
  // LEAVE REQUESTS
  // =========================
  // getLeaves: () => api.get("/leave"),

  // updateLeaveStatus: (id, status) =>
  //   api.put(`/leave/${id}/status`, { status }),
getLeaves: () => api.get("/leave"),

updateLeaveStatus: (id, status) =>
  api.patch(`/leave/${id}/status`, { status }),
  deleteLeave: (id) =>
    api.delete(`/leave/${id}`),

  // =========================
  // ATTENDANCE
  // =========================
  getAttendance: () => api.get("/attendance"),

  markAttendance: (data) =>
    api.post("/attendance", data),

  updateAttendance: (id, data) =>
    api.put(`/attendance/${id}`, data),

  // =========================
  // FOOD MENU
  // =========================
 
  getFoodMenu: () => api.get("/food-menu"),

addFoodMenu: (data) => api.post("/food-menu", data),

updateFoodMenu: (id, data) =>
  api.put(`/food-menu/${id}`, data),

deleteFoodMenu: (id) =>
  api.delete(`/food-menu/${id}`),
  // =========================
  // NOTICES
  // =========================
  // getNotices: () => api.get("/notices"),

  // addNotice: (data) =>
  //   api.post("/notices", data),

  // updateNotice: (id, data) =>
  //   api.put(`/notices/${id}`, data),

  // deleteNotice: (id) =>
  //   api.delete(`/notices/${id}`)

  getNotices: () => api.get("/notices"),

addNotice: (data) => api.post("/notices", data),

updateNotice: (id, data) =>
  api.put(`/notices/${id}`, data),

deleteNotice: (id) =>
  api.delete(`/notices/${id}`)
};

export default adminService;
