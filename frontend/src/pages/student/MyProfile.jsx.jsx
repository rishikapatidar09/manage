import { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";

function MyProfile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    courseYear: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get("/students/profile");

        setProfile((prev) => ({
          ...prev,
          ...(data.student || data),
        }));
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Failed to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      const { data } = await api.put("/students/profile", profile);

      setProfile((prev) => ({
        ...prev,
        ...(data.student || data),
      }));

      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Profile update failed"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader message="Loading profile..." />;
  }

  return (
    <div className="page-container">
      <h2>My Profile</h2>

      {message && <p>{message}</p>}

      <form className="profile-form" onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input
          name="name"
          value={profile.name || ""}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={profile.email || ""}
          disabled
        />

        <label>Phone</label>
        <input
          name="phone"
          value={profile.phone || ""}
          onChange={handleChange}
        />

        <label>Course</label>
        <input
          name="course"
          value={profile.course || ""}
          onChange={handleChange}
        />

        <label>Course Year</label>
        <input
          name="courseYear"
          value={profile.courseYear || ""}
          onChange={handleChange}
        />

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Update Profile"}
        </button>

      </form>
    </div>
  );
}

export default MyProfile;