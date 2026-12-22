
import { useEffect, useState } from "react";
import api, { getError } from "../../services/api";

function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Date Filters
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  // Date Range Filters
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Today's date
  const today = new Date().toLocaleDateString("en-CA");

  // Fetch students
  useEffect(() => {
    let ignore = false;

    const loadStudents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/admin/students");

        const studentData =
          response.data.students ||
          response.data.data?.students ||
          response.data.data ||
          response.data;

        if (!ignore) {
          setStudents(
            Array.isArray(studentData) ? studentData : []
          );
        }
      } catch (err) {
        if (!ignore) {
          setError(getError(err));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadStudents();

    return () => {
      ignore = true;
    };
  }, []);

  // Delete student
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      setError("");

      await api.delete(`/admin/students/${id}`);

      setStudents((previousStudents) =>
        previousStudents.filter(
          (student) => student._id !== id
        )
      );
    } catch (err) {
      setError(getError(err));
    } finally {
      setDeletingId(null);
    }
  };

  // Available Admission Years
  const availableYears = [
    ...new Set(
      students
        .map((student) => {
          if (!student.createdAt) return null;

          const date = new Date(student.createdAt);

          return isNaN(date.getTime())
            ? null
            : date.getFullYear().toString();
        })
        .filter(Boolean)
    )
  ].sort((a, b) => Number(b) - Number(a));

  // Filter Students
  const filteredStudents = students.filter((student) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      student.name?.toLowerCase().includes(searchValue) ||
      student.email?.toLowerCase().includes(searchValue) ||
      student.phone?.toString().includes(searchValue) ||
      student.course?.toLowerCase().includes(searchValue);

    const admissionDate = student.createdAt
      ? new Date(student.createdAt)
      : null;

    const validDate =
      admissionDate && !isNaN(admissionDate.getTime());

    const matchesDate =
      !selectedDate ||
      (validDate &&
        admissionDate.toLocaleDateString("en-CA") === selectedDate);

    const matchesMonth =
      !selectedMonth ||
      (validDate &&
        String(admissionDate.getMonth() + 1) === selectedMonth);

    const matchesYear =
      !selectedYear ||
      (validDate &&
        String(admissionDate.getFullYear()) === selectedYear);

    // Date Range Filter
    const studentDate = validDate
      ? admissionDate.toLocaleDateString("en-CA")
      : "";

    const matchesFromDate =
      !fromDate || (studentDate && studentDate >= fromDate);

    const matchesToDate =
      !toDate || (studentDate && studentDate <= toDate);

    return (
      matchesSearch &&
      matchesDate &&
      matchesMonth &&
      matchesYear &&
      matchesFromDate &&
      matchesToDate
    );
  });

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setSelectedDate("");
    setSelectedMonth("");
    setSelectedYear("");
    setFromDate("");
    setToDate("");
  };

  const hasDateFilter =
    selectedDate ||
    selectedMonth ||
    selectedYear ||
    fromDate ||
    toDate;

  return (
    <div className="manage-students">

      {/* Page Header */}
      <div className="students-page-header">
        <div>
          <span className="page-eyebrow">ADMINISTRATION</span>
          <h1>Manage Students</h1>
          <p>View and manage all registered hostel students.</p>
        </div>

        <div className="student-total">
          <span>👩‍🎓</span>
          <div>
            <strong>{students.length}</strong>
            <small>Total Students</small>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="student-stats">

        <div className="student-stat-card">
          <div className="stat-icon gold">👩‍🎓</div>
          <div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
          </div>
        </div>

        <div className="student-stat-card">
          <div className="stat-icon green">✓</div>
          <div>
            <p>Showing Students</p>
            <h2>{filteredStudents.length}</h2>
          </div>
        </div>

        <div className="student-stat-card">
          <div className="stat-icon blue">📅</div>
          <div>
            <p>
              {hasDateFilter
                ? "Admissions Found"
                : "Total Admissions"}
            </p>
            <h2>
              {hasDateFilter
                ? filteredStudents.length
                : students.length}
            </h2>
          </div>
        </div>

      </div>

      {/* Student Table */}
      <div className="students-table-card">

        <div className="students-table-header">
          <div>
            <h2>Student Directory</h2>
            <p>Manage registered student information</p>
          </div>

          <div className="student-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search name, email, phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Admission Filters */}
        <div className="student-filter-section">

          <div className="student-filter-heading">
            <div>
              <h3>📊 Admission Records Filter</h3>
              <p>
                Check how many students joined in a particular period.
              </p>
            </div>

            <button
              type="button"
              className="student-reset-btn"
              onClick={resetFilters}
            >
              ↻ Reset Filters
            </button>
          </div>

          {/* Single Date, Month, Year */}
          <div className="student-filter-grid">

            <div className="student-filter-group">
              <label>Admission Date</label>
              <input
                type="date"
                value={selectedDate}
                max={today}
                onChange={(e) => {
                  const value = e.target.value;

                  if (value > today) {
                    setSelectedDate("");
                    return;
                  }

                  setSelectedDate(value);
                  setSelectedMonth("");
                  setSelectedYear("");
                  setFromDate("");
                  setToDate("");
                }}
              />
            </div>

            <div className="student-filter-group">
              <label>Select Month</label>
              <select
                value={selectedMonth}
                onChange={(e) => {
                  setSelectedMonth(e.target.value);
                  setSelectedDate("");
                  setFromDate("");
                  setToDate("");
                }}
              >
                <option value="">All Months</option>

                {[
                  "January", "February", "March",
                  "April", "May", "June",
                  "July", "August", "September",
                  "October", "November", "December"
                ].map((month, index) => (
                  <option key={month} value={String(index + 1)}>
                    {month}
                  </option>
                ))}
              </select>
            </div>

            <div className="student-filter-group">
              <label>Select Year</label>
              <select
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value);
                  setSelectedDate("");
                  setFromDate("");
                  setToDate("");
                }}
              >
                <option value="">All Years</option>

                {availableYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Date Range Filter */}
          <div className="student-range-section">

            <div className="student-range-heading">
              <div>
                <h3>🗓️ Custom Date Range</h3>
                <p>
                  Find total admissions between two selected dates.
                </p>
              </div>
            </div>

            <div className="student-filter-grid">

              <div className="student-filter-group">
                <label>From Date</label>
                <input
                  type="date"
                  value={fromDate}
                  max={toDate || today}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (value > today) return;

                    setFromDate(value);
                    setSelectedDate("");
                    setSelectedMonth("");
                    setSelectedYear("");

                    if (toDate && value > toDate) {
                      setToDate("");
                    }
                  }}
                />
              </div>

              <div className="student-filter-group">
                <label>To Date</label>
                <input
                  type="date"
                  value={toDate}
                  min={fromDate || undefined}
                  max={today}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (value > today) return;
                    if (fromDate && value < fromDate) return;

                    setToDate(value);
                    setSelectedDate("");
                    setSelectedMonth("");
                    setSelectedYear("");
                  }}
                />
              </div>

            </div>

          </div>

          {/* Admission Result */}
          <div className="student-admission-result">
            <div>
              <span className="admission-result-icon">🎓</span>

              <div>
                <strong>
                  {filteredStudents.length} Admissions Found
                </strong>

                <p>
                  {fromDate && toDate
                    ? `Admissions from ${fromDate} to ${toDate}`
                    : fromDate
                    ? `Admissions from ${fromDate} onwards`
                    : toDate
                    ? `Admissions up to ${toDate}`
                    : selectedDate
                    ? `Admission date: ${selectedDate}`
                    : selectedMonth && selectedYear
                    ? `Admissions in ${new Date(
                        2000,
                        Number(selectedMonth) - 1
                      ).toLocaleString("en-US", {
                        month: "long"
                      })}, ${selectedYear}`
                    : selectedMonth
                    ? `Admissions in ${new Date(
                        2000,
                        Number(selectedMonth) - 1
                      ).toLocaleString("en-US", {
                        month: "long"
                      })} (all years)`
                    : selectedYear
                    ? `Admissions in ${selectedYear}`
                    : "Showing all admission records"}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Error */}
        {error && (
          <div className="students-error">
            <span>⚠</span>
            {error}
          </div>
        )}

        {/* Loading and Table */}
        {loading ? (
          <div className="students-loading">
            <div className="students-spinner"></div>
            <p>Loading students...</p>
          </div>
        ) : (
          <div className="students-table-wrapper">

            <table className="students-table">

              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>EMAIL</th>
                  <th>PHONE</th>
                  <th>COURSE</th>
                  <th>YEAR</th>
                  <th>ADMISSION DATE</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <tr key={student._id}>

                      <td>
                        <div className="student-name-cell">
                          <div className="student-avatar">
                            {student.name?.charAt(0)?.toUpperCase() || "S"}
                          </div>
                          <strong>{student.name || "N/A"}</strong>
                        </div>
                      </td>

                      <td>{student.email || "N/A"}</td>
                      <td>{student.phone || "N/A"}</td>

                      <td>
                        <span className="course-badge">
                          {student.course || "N/A"}
                        </span>
                      </td>

                      <td>{student.courseYear || "N/A"}</td>

                      <td>
                        {student.createdAt
                          ? new Date(
                              student.createdAt
                            ).toLocaleDateString("en-IN")
                          : "N/A"}
                      </td>

                      <td>
                        <button
                          className="student-delete-btn"
                          onClick={() => deleteStudent(student._id)}
                          disabled={deletingId === student._id}
                        >
                          {deletingId === student._id
                            ? "Deleting..."
                            : "🗑 Delete"}
                        </button>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">
                      <div className="students-empty">
                        <span>👩‍🎓</span>
                        <h3>No Students Found</h3>
                        <p>
                          {search || hasDateFilter
                            ? "Try changing your search or admission date filters."
                            : "No students are registered yet."}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>

          </div>
        )}

        {/* Footer */}
        <div className="students-table-footer">
          Showing {filteredStudents.length} of {students.length} students
        </div>

      </div>
    </div>
  );
}

export default ManageStudents;
