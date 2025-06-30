import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import "../style/ProfileSetup.css"; // ✅ CSS file

const ProfileSetup = () => {
  const { user, login } = useAuth();
  const [form, setForm] = useState({
    skillLevel: "",
    language: "",
    availability: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put(`/users/${user.id}/profile`, form); // PUT to update profile
      login(res.data.user, res.data.token); // ✅ correctly set user context 
      toast.success("Profile setup complete!");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Profile update failed");
    }
  };

  return (
    <div className="profile-setup-container">
      <form className="profile-setup-form" onSubmit={handleSubmit}>
        <h2 className="profile-setup-title">Complete Your Profile</h2>

        <select
          name="skillLevel"
          value={form.skillLevel}
          onChange={handleChange}
          required
          className="profile-setup-input"
        >
          <option value="">Skill Level</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>

        <input
          name="language"
          placeholder="Preferred Language (e.g., JavaScript)"
          value={form.language}
          onChange={handleChange}
          className="profile-setup-input"
          required
        />

        <input
          name="availability"
          placeholder="Your Availability (e.g., Evening)"
          value={form.availability}
          onChange={handleChange}
          className="profile-setup-input"
          required
        />

        <button type="submit" className="profile-setup-button">
          Save Profile
        </button>
      </form>
    </div>
  );
};

export default ProfileSetup;